# alishahat.com

A static site: three pages, one stylesheet, one small script for the gallery and no build step.

- `public/index.html`: home page, `/`
- `public/starry-night.html`: song page, `/starry-night`
- `public/gallery.html`: photo gallery, `/gallery`; photos are in `public/img/gallery`
- `public/img/share-home.jpg` and `share-starry-night.jpg`: link preview images

## Deploy

    gcloud run deploy alishahat --source . --region europe-west1 --allow-unauthenticated

## Connect the domain

    gcloud domains verify alishahat.com
    gcloud beta run domain-mappings create --service alishahat --domain alishahat.com --region europe-west1
    gcloud beta run domain-mappings describe --domain alishahat.com --region europe-west1

Add the DNS records from the last command at your domain registrar. The HTTPS
certificate is issued automatically once DNS has updated.

Domain mapping is a Google preview feature and only works in some regions
(europe-west1 is one). Google recommends a load balancer or Firebase Hosting for
production sites.

## Link previews

Previews load their image from https://alishahat.com, so they only work once the
domain is live. WhatsApp and Slack remember old previews. After changing one,
share the link with something new on the end, such as `/starry-night?v=2`.

## Run locally

    docker build -t alishahat . && docker run --rm -p 8080:8080 alishahat

## Credits

Source Sans 3 and Playfair Display (SIL Open Font License). Flags from flag-icons (MIT). Christmas tree from Noto Color Emoji (SIL Open Font License).

## Sharing before the domain is ready

Previews can use the temporary Cloud Run address instead. Swap it in, then deploy again
(on Linux, use `sed -i` without the `''`):

    sed -i '' 's#https://alishahat.com#https://YOUR-SERVICE.run.app#g' public/*.html
