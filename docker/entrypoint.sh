#!/usr/bin/env bash
set -Eeuo pipefail

backend_pid=
nginx_pid=

stop_children() {
    for pid in "$backend_pid" "$nginx_pid"; do
        if [[ -n "$pid" ]]; then
            kill -TERM "$pid" 2>/dev/null || true
        fi
    done

    for pid in "$backend_pid" "$nginx_pid"; do
        if [[ -n "$pid" ]]; then
            wait "$pid" 2>/dev/null || true
        fi
    done
}

handle_shutdown() {
    trap - TERM INT
    stop_children
    exit 0
}

trap handle_shutdown TERM INT

java -jar /app/app.jar &
backend_pid=$!

nginx -c /etc/nginx/nginx.conf -g 'daemon off;' &
nginx_pid=$!

set +e
wait -n "$backend_pid" "$nginx_pid"
status=$?
set -e

stop_children

if [[ "$status" -eq 0 ]]; then
    echo "A supervised process exited unexpectedly" >&2
    status=1
fi

exit "$status"
