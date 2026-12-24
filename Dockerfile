FROM nginx:stable-alpine
ENV PORT=8080
# Only ${PORT} is filled in; nginx's own $variables are left alone.
ENV NGINX_ENVSUBST_FILTER=^PORT$
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY public /usr/share/nginx/html
EXPOSE 8080
