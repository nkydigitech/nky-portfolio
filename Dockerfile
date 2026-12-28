FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/
COPY src/css/style.css /usr/share/nginx/html/src/css/
COPY src/js/main.js /usr/share/nginx/html/src/js/
COPY src/images/mark.svg src/images/nkechi.webp /usr/share/nginx/html/src/images/
