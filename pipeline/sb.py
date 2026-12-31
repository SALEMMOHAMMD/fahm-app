"""Small Supabase client for the pipeline: auth, rows, storage.

The app already stores lectures in the `lectures` table and their files in the
`lectures` bucket under <user_id>/<lecture_id>/. The pipeline uses the same
paths, with a user token, so nothing needs a service key in a public repo.
"""
from __future__ import annotations

import json
import mimetypes
import os
import urllib.error
import urllib.parse
import urllib.request

DEFAULT_URL = "https://yxdigojoyneujiwewsaa.supabase.co"
DEFAULT_KEY = "sb_publishable_qkgSaf-53Cm04zm5AnSPZA_UJG2WbFa"


class Supa:
    def __init__(self, url: str = None, key: str = None, token: str = None):
        self.url = (url or os.environ.get("SUPABASE_URL") or DEFAULT_URL).rstrip("/")
        self.key = key or os.environ.get("SUPABASE_KEY") or DEFAULT_KEY
        self.token = token or os.environ.get("SUPABASE_USER_TOKEN") or ""

    # ---------------------------------------------------------------- plumbing
    def _req(self, path, method="GET", body=None, raw=None, ctype="application/json", extra=None):
        data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
        headers = {"apikey": self.key}
        if self.token:
            headers["Authorization"] = "Bearer " + self.token
        if data is not None:
            headers["Content-Type"] = ctype
        if extra:
            headers.update(extra)
        req = urllib.request.Request(self.url + path, data=data, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                payload = r.read()
                if not payload:
                    return None
                try:
                    return json.loads(payload.decode())
                except Exception:
                    return payload
        except urllib.error.HTTPError as e:
            raise RuntimeError("%s %s -> %s %s" % (method, path.split("?")[0], e.code,
                                                  e.read().decode(errors="replace")[:300]))

    # -------------------------------------------------------------------- auth
    def sign_in(self, email: str, password: str):
        j = self._req("/auth/v1/token?grant_type=password", "POST", {"email": email, "password": password})
        self.token = j["access_token"]
        return j

    def sign_up(self, email: str, password: str):
        j = self._req("/auth/v1/signup", "POST", {"email": email, "password": password})
        if j.get("access_token"):
            self.token = j["access_token"]
        return j

    def user_id(self):
        j = self._req("/auth/v1/user")
        return j.get("id")

    # ------------------------------------------------------------------- rows
    def lectures(self):
        return self._req("/rest/v1/lectures?select=*&order=created_at.desc")

    def insert_lecture(self, row):
        out = self._req("/rest/v1/lectures", "POST", row, extra={"Prefer": "return=representation"})
        return out[0] if isinstance(out, list) and out else out

    def patch_lecture(self, lecture_id, patch):
        return self._req("/rest/v1/lectures?id=eq." + urllib.parse.quote(str(lecture_id)), "PATCH", patch,
                         extra={"Prefer": "return=representation"})

    # ---------------------------------------------------------------- storage
    def upload(self, path: str, data: bytes, ctype: str = None):
        ctype = ctype or mimetypes.guess_type(path)[0] or "application/octet-stream"
        return self._req("/storage/v1/object/lectures/" + path, "POST", raw=data, ctype=ctype,
                         extra={"x-upsert": "true"})

    def sign(self, path: str, secs: int = 3600):
        j = self._req("/storage/v1/object/sign/lectures/" + path, "POST", {"expiresIn": secs})
        if isinstance(j, dict) and j.get("signedURL"):
            return self.url + "/storage/v1" + j["signedURL"]
        return ""
