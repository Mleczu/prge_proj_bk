FROM node:20

WORKDIR app

COPY config/node/frontend/package.json .

RUN ["npm", "install"]

COPY config/node/frontend .

RUN CI=false

RUN ["npm", "start"]