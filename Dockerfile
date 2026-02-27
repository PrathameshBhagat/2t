FROM node:14.5.0-alpine
MAINTAINER BBAILEY

RUN mkdir -p /usr/src/app
ENV PATH=/usr/src/app/node_modules/.bin:$PATH
ENV DISABLE_ESLINT_PLUGIN=true
ENV ESLINT_NO_DEV_ERRORS=true

# Everything under WORKDIR will assume your container destination is this directory
WORKDIR /usr/src/app

COPY Makefile package.json package-lock.json ./

RUN npm install --quiet

COPY ./ ./

EXPOSE 3000

# Start Application
CMD ["npm start"]
