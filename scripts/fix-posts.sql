-- Signal: corrected tool posts (Suricata, Wireshark, Zeek, ZAP, sqlmap, Ghidra)
-- Run in Supabase -> SQL Editor. Paste the whole file and click Run.
-- Step 0 backs up the original rows into posts_backup_20261207 first.

-- 0. Backup (locked down so it is not readable through the public API)
create table posts_backup_20261207 as
  select * from posts
  where slug in ('suricata','wireshark','zeek','zap','sqlmap','ghidra','ransomware-leak-sites-q2-2026');
alter table posts_backup_20261207 enable row level security;

-- 1. Suricata
update posts set body = $body$## What it is

Suricata inspects network traffic in real time and raises alerts when it matches known attack patterns (an IDS), and it can also block traffic inline (an IPS). It also logs protocol details such as DNS, HTTP, and TLS, which makes it useful for investigation as well as detection.

## Running Suricata

```
# Run against a live interface
suricata -i eth0

# Run against a saved capture file
suricata -r capture.pcap

# Run with a specific config file
suricata -c /etc/suricata/suricata.yaml -i eth0

# Run as a background daemon
suricata -D -i eth0
```

## Rule management

```
# Test the configuration and rules for errors
sudo suricata -T -c /etc/suricata/suricata.yaml -v

# Download and merge the latest rules
sudo suricata-update

# List available rule sources
sudo suricata-update list-sources

# List the sources you have enabled
sudo suricata-update list-enabled-sources

# Enable a specific ruleset, then update
sudo suricata-update enable-source et/open
sudo suricata-update

# Load the updated rules into a running Suricata
sudo suricatasc -c reload-rules
```

## Rule syntax basics

```
# A simple alert rule: detect any traffic to a specific port
alert tcp any any -> any 4444 (msg:"Possible reverse shell port"; sid:1000001;)

# Detect a string in HTTP traffic
alert http any any -> any any (msg:"Suspicious user agent"; http.user_agent; content:"sqlmap"; sid:1000002;)

# Detect a DNS query to a specific domain
alert dns any any -> any any (msg:"DNS query to suspicious domain"; dns.query; content:"malicious-example.com"; sid:1000003;)
```

## Custom rules

```
# Add a custom rule file in suricata.yaml under rule-files:
# - custom.rules

# Then place rules in the folder set by default-rule-path in suricata.yaml
# (commonly /var/lib/suricata/rules or /etc/suricata/rules)

# Reload rules without restarting
sudo suricatasc -c reload-rules

# Or send the reload signal directly
sudo kill -USR2 $(pidof suricata)
```

## Logs (EVE JSON format)

```
# EVE log location (configured in suricata.yaml)
tail -f /var/log/suricata/eve.json

# Pretty-print the latest event
tail -n 1 /var/log/suricata/eve.json | jq .

# Filter only alert events
jq 'select(.event_type=="alert")' /var/log/suricata/eve.json

# Filter only DNS events
jq 'select(.event_type=="dns")' /var/log/suricata/eve.json

# Filter only HTTP events
jq 'select(.event_type=="http")' /var/log/suricata/eve.json
```

## Useful jq queries

```
# List all alert messages seen
jq -r 'select(.event_type=="alert") | .alert.signature' /var/log/suricata/eve.json | sort | uniq -c

# List all source IPs that triggered alerts
jq -r 'select(.event_type=="alert") | .src_ip' /var/log/suricata/eve.json | sort | uniq -c

# Show all flows to a specific destination port
jq 'select(.event_type=="flow" and .dest_port==4444)' /var/log/suricata/eve.json
```

## Performance and modes

```
# Run in IDS mode (default, detect and log only)
suricata -i eth0

# Run in IPS mode with nfqueue (requires iptables setup)
suricata -q 0

# Show runtime counters (needs the unix-command socket enabled)
sudo suricatasc -c dump-counters

# Or watch the stats log
tail -f /var/log/suricata/stats.log

# Or read stats events from EVE JSON (needs stats enabled in suricata.yaml)
jq 'select(.event_type=="stats")' /var/log/suricata/eve.json
```

## Typical workflow

```
# 1. Validate config and rules before deploying
suricata -T -c /etc/suricata/suricata.yaml

# 2. Start monitoring an interface
suricata -D -i eth0 -c /etc/suricata/suricata.yaml

# 3. Watch alerts in real time
tail -f /var/log/suricata/eve.json | jq 'select(.event_type=="alert")'

# 4. Investigate a flagged source IP across all logged protocols
jq 'select(.src_ip=="192.0.2.10")' /var/log/suricata/eve.json
```
$body$ where slug = 'suricata';

-- 2. Wireshark
update posts set body = $body$## What it is

Wireshark captures and inspects network traffic. It shows every packet broken into its protocol layers, so you can see exactly what two machines said to each other. The command-line version is called tshark and is useful when a GUI is not available, such as on a remote server.

## Capturing traffic

```
# List available interfaces
tshark -D

# Capture on a specific interface
tshark -i eth0

# Capture a fixed number of packets
tshark -i eth0 -c 100

# Capture and write to a file
tshark -i eth0 -w capture.pcap

# Read a saved capture file
tshark -r capture.pcap
```

## Display filters (GUI filter bar or tshark -Y)

```
# Only HTTP traffic
http

# Only traffic to or from an IP
ip.addr == 192.168.1.5

# Only traffic on a specific port
tcp.port == 443

# Only DNS queries (responses have dns.flags.response == 1)
dns.flags.response == 0

# Only TCP SYN packets
tcp.flags.syn == 1 and tcp.flags.ack == 0

# Exclude a protocol
not arp
```

## Capture filters (set before capturing, BPF syntax)

```
# Capture only a host
host 192.168.1.5

# Capture only a port
port 80

# Capture a subnet
net 192.168.1.0/24

# Combine filters
host 192.168.1.5 and port 443
```

## Following a conversation

```
# Follow a TCP stream (reassembles the full conversation)
tshark -r capture.pcap -q -z follow,tcp,ascii,0

# Show only packets for one stream
tcp.stream == 0
```

## Useful filters for investigation

```
# Find failed TCP connections (reset packets)
tcp.flags.reset == 1

# Find large packets
frame.len > 1000

# Find HTTP requests only (not responses)
http.request

# Find a specific HTTP host header
http.host == "example.com"

# Find plaintext passwords in common protocols
tcp contains "password"
```

## Extracting data with tshark

```
# Print only source and destination IPs
tshark -r capture.pcap -T fields -e ip.src -e ip.dst

# Count packets per protocol
tshark -r capture.pcap -q -z io,phs

# Export HTTP objects (files transferred over HTTP); create the folder first
mkdir output_folder
tshark -r capture.pcap -q --export-objects http,output_folder
```

## Statistics

```
# Conversation statistics (who talked to whom)
tshark -r capture.pcap -q -z conv,tcp

# Endpoint statistics
tshark -r capture.pcap -q -z endpoints,ip

# Protocol hierarchy
tshark -r capture.pcap -q -z io,phs
```

## Practical workflow

```
# 1. Capture traffic while reproducing an issue
tshark -i eth0 -w issue.pcap

# 2. Stop capture, then filter for errors
tshark -r issue.pcap -Y "tcp.flags.reset == 1 or icmp"

# 3. Follow the relevant stream to see the full exchange
tshark -r issue.pcap -q -z follow,tcp,ascii,0
```
$body$ where slug = 'wireshark';

-- 3. Zeek
update posts set body = $body$## What it is

Zeek (formerly Bro) turns network traffic into detailed, structured logs instead of just raising alerts. It records connections, DNS lookups, HTTP requests, files transferred, and more, which makes it a favorite for threat hunting and incident response after the fact.

## Running Zeek

```
# Run Zeek on a live interface
zeek -i eth0

# Run Zeek against a saved capture file
zeek -r capture.pcap

# Run with a specific script loaded
zeek -r capture.pcap local

# Run in the background as a managed deployment
zeekctl deploy
```

## zeekctl basics (for persistent deployments)

```
# Check status of all nodes
zeekctl status

# Start Zeek
zeekctl start

# Stop Zeek
zeekctl stop

# Restart after a config change
zeekctl deploy
```

## Default log files (created in the working directory)

```
conn.log       every network connection seen
dns.log        DNS queries and responses
http.log       HTTP requests and responses
ssl.log        TLS/SSL handshake details
files.log      files transferred over the network
notice.log     Zeek's own generated alerts
weird.log      unusual or malformed traffic
```

## Reading logs with zeek-cut

```
# Show specific columns from conn.log
cat conn.log | zeek-cut id.orig_h id.resp_h id.resp_p proto

# Show source IP and query for DNS
cat dns.log | zeek-cut id.orig_h query

# Show HTTP host and URI
cat http.log | zeek-cut host uri

# Show TLS server name (SNI) for each connection
cat ssl.log | zeek-cut id.orig_h server_name
```

## Common investigation queries

```
# Find the top talkers by connection count
cat conn.log | zeek-cut id.orig_h | sort | uniq -c | sort -rn | head

# Find all connections to a specific destination IP
cat conn.log | zeek-cut id.orig_h id.resp_h id.resp_p | awk '$2=="192.0.2.10"'

# Find all DNS queries for a specific domain
cat dns.log | zeek-cut query | grep "example.com"

# Find unusually long connections (possible beaconing or tunneling)
cat conn.log | zeek-cut id.orig_h id.resp_h duration | sort -k3 -n | tail

# List files downloaded with their hashes
cat files.log | zeek-cut fuid filename md5 sha1
```

## Writing a simple custom script

```
# example.zeek: raise a notice whenever a connection is made to port 4444
redef enum Notice::Type += { Port_4444 };

event connection_established(c: connection)
    {
    if ( c$id$resp_p == 4444/tcp )
        NOTICE([$note=Port_4444,
                $msg="Connection to port 4444 detected",
                $conn=c]);
    }
```

```
# Run Zeek with the custom script (notices appear in notice.log)
zeek -r capture.pcap example.zeek
```

## Combining with jq-style JSON logs

```
# Enable JSON log output: add this line to local.zeek
redef LogAscii::use_json = T;

# Or turn it on for a single run from the command line
zeek -r capture.pcap LogAscii::use_json=T

# JSON logs use flat keys such as "id.orig_h", so quote them in jq
# (zeek-cut only works on the default tab-separated logs)
jq '."id.orig_h", ."id.resp_h", ."id.resp_p"' conn.log

# Filter JSON conn.log for traffic on a specific port
jq 'select(."id.resp_p"==445)' conn.log
```

## Typical workflow

```
# 1. Run Zeek against a capture or live interface
zeek -r incident.pcap

# 2. Check conn.log for the busiest or longest-lived connections
cat conn.log | zeek-cut id.orig_h id.resp_h duration | sort -k3 -n | tail

# 3. Pivot into dns.log for the host involved
cat dns.log | zeek-cut id.orig_h query | awk '$1=="192.0.2.10"'

# 4. Check files.log for anything downloaded during the connection
cat files.log | zeek-cut tx_hosts rx_hosts filename md5
```
$body$ where slug = 'zeek';

-- 4. ZAP
update posts set body = $body$## What it is

ZAP (Zed Attack Proxy) sits between your browser and a website so you can inspect and modify traffic, and it can also run automated scans for common web vulnerabilities. The command-line tool is useful for running scans in scripts or CI pipelines. Use it only against applications you own or are authorized to test.

## Running ZAP

```
# Start ZAP with its desktop GUI
zap.sh

# Start ZAP in daemon mode (headless, API only)
zap.sh -daemon -port 8080

# Start with a fixed API key (use a long random value of your own)
zap.sh -daemon -port 8080 -config api.key=YOUR_LONG_RANDOM_KEY
```

## Baseline scan (quick, passive, CI-friendly)

The scan scripts (zap-baseline.py, zap-full-scan.py, zap-api-scan.py) ship inside ZAP's Docker image. The examples below run them through Docker and save reports to the current folder (if the report is not written, run chmod a+w . first).

```
# Run the baseline scan against a target
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://example.com

# Save the report as HTML
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://example.com -r report.html

# Save the report as JSON
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://example.com -J report.json
```

## Full scan (active, more thorough, slower)

```
# Run a full active scan
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-full-scan.py -t https://example.com

# Full scan with a report; -l WARN only controls which alerts are shown
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-full-scan.py -t https://example.com -r report.html -l WARN
```

## API scan (for REST/SOAP/GraphQL APIs)

```
# Scan using an OpenAPI definition file (place openapi.json in the current folder)
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-api-scan.py -t openapi.json -f openapi

# Scan a live API definition URL
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-api-scan.py -t https://api.example.com/openapi.json -f openapi
```

## Using the ZAP API directly (via curl)

When ZAP runs with an API key, every call needs apikey=YOUR_LONG_RANDOM_KEY.

```
# Start a spider scan
curl "http://localhost:8080/JSON/spider/action/scan/?url=https://example.com&apikey=YOUR_LONG_RANDOM_KEY"

# Check spider scan progress (0-100)
curl "http://localhost:8080/JSON/spider/view/status/?apikey=YOUR_LONG_RANDOM_KEY"

# Start an active scan
curl "http://localhost:8080/JSON/ascan/action/scan/?url=https://example.com&apikey=YOUR_LONG_RANDOM_KEY"

# Check active scan progress
curl "http://localhost:8080/JSON/ascan/view/status/?apikey=YOUR_LONG_RANDOM_KEY"

# Get all alerts found so far
curl "http://localhost:8080/JSON/core/view/alerts/?apikey=YOUR_LONG_RANDOM_KEY"
```

## Authentication for scanning logged-in areas

```
# Set the authentication method for a context (form-based example)
# Note: form-based login also needs loginRequestData; it is often easier to
# set up authentication in the desktop GUI and export the context
curl "http://localhost:8080/JSON/authentication/action/setAuthenticationMethod/?contextId=1&authMethodName=formBasedAuthentication&authMethodConfigParams=loginUrl%3Dhttps%3A%2F%2Fexample.com%2Flogin&apikey=YOUR_LONG_RANDOM_KEY"

# Set login credentials for a user
curl "http://localhost:8080/JSON/users/action/setAuthenticationCredentials/?contextId=1&userId=0&authCredentialsConfigParams=username%3Dtest%26password%3Dtest123&apikey=YOUR_LONG_RANDOM_KEY"
```

## Excluding parts of a site from scanning

```
# Exclude a URL pattern from the context (the default context is named "Default Context")
curl "http://localhost:8080/JSON/context/action/excludeFromContext/?contextName=Default%20Context&regex=.*logout.*&apikey=YOUR_LONG_RANDOM_KEY"
```

## Reports

```
# Generate an HTML report via the API
curl "http://localhost:8080/OTHER/core/other/htmlreport/?apikey=YOUR_LONG_RANDOM_KEY" -o report.html

# Generate an XML report
curl "http://localhost:8080/OTHER/core/other/xmlreport/?apikey=YOUR_LONG_RANDOM_KEY" -o report.xml
```

## Typical CI workflow

```
# 1. Run a baseline scan as a fast sanity check
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://staging.example.com -r baseline.html

# 2. If that passes, run a fuller active scan before release
docker run --rm -v "$(pwd):/zap/wrk/:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-full-scan.py -t https://staging.example.com -r full.html

# 3. The scan scripts set the exit code: 0 = pass, 1 = at least one FAIL alert,
#    2 = at least one WARN alert, 3 = other error. A CI job therefore fails on
#    warnings by default. Add -I to ignore warnings and fail only on FAIL alerts.
```
$body$ where slug = 'zap';

-- 5. sqlmap
update posts set body = $body$## What it is

sqlmap automates finding and exploiting SQL injection in web applications, and it can go on to extract database contents once a flaw is confirmed. Use it only against applications you own or are authorized to test.

## Basic usage

```
# Test a single URL parameter
sqlmap -u "https://example.com/item?id=1"

# Test a POST request with data
sqlmap -u "https://example.com/login" --data="user=admin&pass=test"

# Load a request from a saved file (e.g. exported from Burp)
sqlmap -r request.txt
```

## Specifying what to test

```
# Test only a specific parameter
sqlmap -u "https://example.com/item?id=1&cat=2" -p id

# Include cookies in the request
sqlmap -u "https://example.com/item?id=1" --cookie="session=abc123"

# Add custom headers
sqlmap -u "https://example.com/item?id=1" --headers="X-Forwarded-For: 127.0.0.1"
```

## Detection level and risk

```
# Increase test thoroughness (1-5, default 1)
sqlmap -u "https://example.com/item?id=1" --level=3

# Increase risk of tests used (1-3, default 1)
sqlmap -u "https://example.com/item?id=1" --risk=2

# Both together for a deeper but slower scan
# Warning: --risk=3 can use payloads that modify data on the target.
# Only use it where that is acceptable, never on production systems.
sqlmap -u "https://example.com/item?id=1" --level=5 --risk=3
```

## Once injection is confirmed

```
# List available databases
sqlmap -u "https://example.com/item?id=1" --dbs

# List tables in a database
sqlmap -u "https://example.com/item?id=1" -D shopdb --tables

# List columns in a table
sqlmap -u "https://example.com/item?id=1" -D shopdb -T users --columns

# Dump a table's contents
sqlmap -u "https://example.com/item?id=1" -D shopdb -T users --dump
```

## Current context shortcuts

```
# Current database user
sqlmap -u "https://example.com/item?id=1" --current-user

# Current database name
sqlmap -u "https://example.com/item?id=1" --current-db

# Check if the current user has admin privileges
sqlmap -u "https://example.com/item?id=1" --is-dba
```

## Authentication and sessions

```
# Use HTTP basic auth
sqlmap -u "https://example.com/item?id=1" --auth-type=basic --auth-cred="user:pass"

# Send a session cookie with every request
sqlmap -u "https://example.com/item?id=1" --cookie="session=abc"
```

## Tuning requests

```
# Set a delay between requests (seconds)
sqlmap -u "https://example.com/item?id=1" --delay=1

# Set number of concurrent threads (max 10)
sqlmap -u "https://example.com/item?id=1" --threads=4

# Use a random User-Agent per request
sqlmap -u "https://example.com/item?id=1" --random-agent

# Reuse the HTTP connection between requests (faster; cannot be combined with --proxy)
sqlmap -u "https://example.com/item?id=1" --keep-alive

# Route traffic through a proxy
sqlmap -u "https://example.com/item?id=1" --proxy="http://127.0.0.1:8080"
```

## Output and automation

```
# Answer prompts automatically with defaults
sqlmap -u "https://example.com/item?id=1" --batch

# Write output to a specific directory
sqlmap -u "https://example.com/item?id=1" --output-dir=./results

# Quieter output (verbosity 0 shows only critical messages; the default is 1)
sqlmap -u "https://example.com/item?id=1" --batch -v 0
```

## Typical workflow

```
# 1. Confirm injection exists
sqlmap -u "https://example.com/item?id=1" --batch

# 2. Enumerate databases
sqlmap -u "https://example.com/item?id=1" --batch --dbs

# 3. Enumerate tables in the target database
sqlmap -u "https://example.com/item?id=1" --batch -D shopdb --tables

# 4. Dump the table of interest
sqlmap -u "https://example.com/item?id=1" --batch -D shopdb -T users --dump
```
$body$ where slug = 'sqlmap';

-- 6. Ghidra (shortcuts I could not verify were replaced with menu paths)
update posts set body = $body$## What it is

Ghidra disassembles and decompiles compiled programs, turning machine code back into something closer to readable source. It is mostly used through its GUI, but it also has a headless mode for scripting and automation. Use it only on binaries you own or are authorized to analyze.

## Starting Ghidra

```
# Launch the GUI (run from the Ghidra install folder; ghidraRun.bat on Windows)
./ghidraRun

# Launch headless mode (no GUI, for scripting). It lives in the support/ folder
# of the install (support\analyzeHeadless.bat on Windows)
./support/analyzeHeadless <project-dir> <project-name> -import <binary-path>

# The examples below assume support/analyzeHeadless is on your PATH
```

## Headless analysis basics

```
# Create a new project and analyze a binary
analyzeHeadless /home/user/ghidra_projects MyProject -import ./sample.exe

# Import without running the default analyzers (faster, less complete)
analyzeHeadless /home/user/ghidra_projects MyProject -import ./sample.exe -noanalysis

# Re-analyze an already-imported binary already in a project
analyzeHeadless /home/user/ghidra_projects MyProject -process sample.exe
```

## Running a script in headless mode

```
# Run a built-in or custom script after import
analyzeHeadless /home/user/ghidra_projects MyProject -import ./sample.exe -postScript MyScript.java

# Specify a custom script directory
analyzeHeadless /home/user/ghidra_projects MyProject -import ./sample.exe -scriptPath /home/user/scripts -postScript MyScript.java
```

## GUI workflow (shortcuts and menu paths in the Code Browser)

```
G                                       Go to address or symbol
L                                       Rename the selected label or variable
;                                       Add a comment at the current line
Right-click function > Edit Function Signature
Right-click item > References > Show References to
Search > Program Text...                Find text across the whole program
Window > Function Graph                 Visual control-flow graph of the current function
```

Shortcuts can differ between versions. See Edit > Tool Options > Key Bindings for the full list in your install.

## Useful GUI windows (Window menu)

```
Symbol Tree       browse functions, labels, and data
Data Type Manager  inspect and import structure definitions
Defined Strings    list all strings found in the binary
Function Graph     visual control-flow graph of a function
Bytes              raw hex view of the binary
```

## Common analysis tasks

```
# Find the program's entry point
# Window > Symbol Tree > search "entry"

# List all imported functions (useful to spot API calls, e.g. network or file access)
# Window > Symbol Tree > Imports

# Search for a specific string
# Search > For Strings... then filter by text

# Jump from a string reference to where it is used
# Right-click string > References > Show References to Address
```

## Scripting (Java or Python)

```
# Example Ghidra script skeleton (Java)
import ghidra.app.script.GhidraScript;

public class ListFunctions extends GhidraScript {
    public void run() throws Exception {
        for (var f : currentProgram.getFunctionManager().getFunctions(true)) {
            println(f.getName() + " @ " + f.getEntryPoint());
        }
    }
}
```

```
# Run that script from the Script Manager in the GUI,
# or headlessly with -postScript ListFunctions.java
```

## Exporting results

```
# Export decompiled C-like output for the whole program:
# File > Export Program..., then choose the C/C++ format

# Export headless with a script that writes decompiled output,
# then run it with -postScript
analyzeHeadless /home/user/ghidra_projects MyProject -import ./sample.exe -postScript ExportDecompiled.java
```

## Typical workflow

```
# 1. Import the binary and let default analysis run
analyzeHeadless /home/user/ghidra_projects MyProject -import ./sample.exe

# 2. Open in the GUI, check Defined Strings for clues about behavior
# 3. Check Symbol Tree > Imports for suspicious API usage
#    (e.g. network, registry, or process-injection calls)
# 4. Use the Decompiler view on the entry point and work outward
# 5. Rename variables and functions as you understand them (L key)
```
$body$ where slug = 'ghidra';

-- 7. Ransomware post wording: "record-level" -> "historically high"
update posts set
  title   = replace(title,   'record-level', 'historically high'),
  summary = replace(summary, 'record-level', 'historically high'),
  body    = replace(body,    'record-level', 'historically high')
where slug = 'ransomware-leak-sites-q2-2026';
