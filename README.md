# Stellar Mentor Chat

A polished React + Vite demo showing an on-chain Stellar Soroban chat interface, complete with a branded landing page and a live `/chat` workflow.

## Overview

This repository contains a small demo app that:

- Uses React + Vite for the frontend
- Connects to Stellar Testnet via wallet authentication
- Interacts with a Soroban smart contract for channels and memos
- Includes a landing page and a dedicated chat page at `/chat`

## Features

- Wallet connect flow for Freighter-supported Stellar accounts
- Create and join public chat channels on-chain
- Send memos with timestamped content through the live contract
- Browse channels, retrieve messages, and inspect contract state
- Quick access to the deployed contract on Stellar Expert

## Screenshots

### Landing Page

![Landing page](public/Screenshot%202026-04-10%20160323.png)

### Chat Interface

![Chat interface](public/Screenshot%202026-04-10%20160402.png)

## Getting Started

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local Vite URL in your browser, then navigate to `/chat` to use the Stellar chat interface.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

- `src/` – React app components and pages
- `lib/stellar.js` – Stellar network integration utilities
- `public/` – Static assets
- `contract/` – Soroban contract source files

## Live Contract

The app links to a deployed Stellar Testnet contract on Stellar Expert.

- Contract explorer: https://stellar.expert/explorer/testnet/contract/CB7M644CYVVGCTLMDIDX4BAZES4D3VX7EDIOBUJNC2H2WQ7UOYDFLBJG

## Notes

This project is set up as a private demo app, so the package name remains `demo1` in `package.json`. Adjust the name and metadata if you convert this into a public repository.
