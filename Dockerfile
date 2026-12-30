FROM node:24-bookworm-slim
WORKDIR /game
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && mkdir /data && chown node:node /data
COPY index.html server.mjs accounts.mjs vault.mjs realm.mjs wire.mjs map.mjs society.mjs bonds.mjs stats.mjs frontier.mjs hearth.mjs items.mjs siege.mjs director.mjs roles.mjs street.mjs district.mjs ./
COPY web ./web
USER node
ENV HOST=0.0.0.0 PORT=4189 SAVE_DIR=/data
EXPOSE 4189
CMD ["node","server.mjs"]
