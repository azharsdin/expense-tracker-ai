# Architecture

```
Browser

↓

Next.js App Router

↓

Server Actions

↓

Services

↓

Supabase
```

## Folder Structure

```
src/

app/

components/

features/

hooks/

lib/

services/

types/

utils/
```

Business logic belongs inside lib/.

UI belongs inside components/.

Pages remain thin.