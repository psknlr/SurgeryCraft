#!/bin/sh
# Runs a command in one of four places, so that several people working at once do not choke the machine.
mkdir -p /tmp/slots; while :; do for i in 1 2 3 4; do ( flock -n 9 || exit 99; "$@"; exit 0 ) 9>/tmp/slots/$i; [ $? -ne 99 ] && exit 0; done; sleep 0.4; done
