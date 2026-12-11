---
title: Custom domains and HTTPS
description: Point a documentation domain to GitHub Pages and a storefront subdomain to Netlify.
---

The Carton guide is at `carton.build`. The [demo screenshot](/#demo-storefront-preview) previews the shop planned for `store.carton.build`. An actual webshop can keep the storefront on its apex domain and the Medusa backend on its provider hostname or an `api` subdomain.

## Documentation on GitHub Pages

1. In GitHub, open **Settings → Pages**, choose **GitHub Actions**, and add the docs domain under **Custom domain**.
2. At the DNS provider for the apex domain, add the GitHub Pages records. GitHub lists its current IPv4 and IPv6 values and also supports an apex ALIAS or ANAME at providers that support it. For `www`, use a CNAME to your account’s `<username>.github.io` hostname.
3. When GitHub validates the DNS and issues its certificate, enable **Enforce HTTPS**. Check the home page and one deep link on the public domain. [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

If you publish this guide from a different repository, update the workflow’s repository condition and the site URL in `docs/astro.config.mjs`.

## Storefront on Netlify

1. Open the storefront’s **Domain management** in Netlify and add the exact subdomain.
2. In Namecheap **Advanced DNS**, create the CNAME for the subdomain, such as host `store` and value `<project>.netlify.app`. Use the target Netlify displays. Keep the registrar’s nameservers and unrelated DNS records.
3. Wait for Netlify to see the record and provision HTTPS. Check that the storefront and its checkout routes work over the new origin.
4. Match the new origin in Medusa’s `STORE_CORS` and the storefront origin used for catalogue images. If seeded images already point to an old hostname, edit those URLs in Medusa Admin or serve the files on the old hostname until the change is complete. [Netlify external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)

## Check the records

```sh
dig +short A carton.build
dig +short CNAME store.carton.build
curl -I https://carton.build
curl -I https://store.carton.build
```

When a certificate is pending, compare the authoritative and public DNS answers first. Leave existing MX and TXT records in place unless a separate mail or verification change requires them.
