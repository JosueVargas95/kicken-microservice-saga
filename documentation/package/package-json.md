Description about package.json

```javascript
{
  "name": "kitchen-microservice",
  "module": "./app/server.mts",
  "type": "module",                                                       // ESModule
  "private": true,
  "devDependencies": {
    "@eslint/js": "9.39.1",
    "@types/bun": "latest",
    "@types/express": "5.0.5",
    "@types/node": "24.10.1",
    "dotenv": "17.2.3",
    "eslint": "9.39.1",
    "eslint-config-prettier": "10.1.8",
    "eslint-plugin-prettier": "5.5.4",
    "globals": "16.5.0",
    "jiti": "2.6.1",
    "prettier": "3.6.2",
    "tsx": "4.20.6",
    "typescript": "5.9.3",
    "typescript-eslint": "8.48.0"
  },
  "peerDependencies": {},
  "dependencies": {
    "express": "5.1.0",
    "express-rate-limit": "8.2.1",
    "helmet": "8.1.0",
    "typeorm": "0.3.27"
  },
  "scripts": {
    "dev": "tsx ./app/server.mts",                                          // Running in dev mode
    "sync:db": "tsx ./app/infrastructure/orm/sequelize/actions/sync.mts",   // Sync our sequelize models
    "prettier-fix": "npx prettier . --write",                               // Prettier to our code
    "eslint-fix": "npx eslint src --fix"                                    // Eslint to our code
  },
  "engines": {
    "node": "22"                                                            // Must-have engine
  }
}
```
