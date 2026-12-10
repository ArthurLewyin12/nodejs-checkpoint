# Node.js Checkpoint

This is my Node.js checkpoint (Advanced Back End Development). There are 5 small exercises, with one file for each.

## Install

Node.js is needed (I used version 20). Then:

```bash
npm install
```

It installs `generate-password` (exercise 4), `nodemailer` and `dotenv` (exercise 5).

## 1. Hello World

`hello-world.js` prints "HELLO WORLD" in the console.

```bash
node hello-world.js
```

```
HELLO WORLD
```

## 2. Server

`server.js` creates a server with the built-in `http` module. It listens on port 3000 and answers `<h1>Hello Node!!!!</h1>` to every request.

```bash
node server.js
```

Then open http://localhost:3000 in the browser. "Hello Node!!!!" is shown as a title. With curl:

```
HTTP/1.1 200 OK
<h1>Hello Node!!!!</h1>
```

Stop the server with Ctrl + C.

## 3. File system

`file-system.js` uses the `fs` module:

- first `fs.writeFileSync()` creates `welcome.txt` with one line, "Hello Node"
- then `fs.readFile()` reads the file and prints what's inside

The instructions say to read `hello.txt`, but the file created just before is `welcome.txt`, so I think it's a typo and I read `welcome.txt`.

```bash
node file-system.js
```

```
welcome.txt created
Hello Node
```

## 4. Password generator

`password-generator.js` uses the `generate-password` package. The `generatePassword(length)` function returns a random password with numbers, symbols, uppercase and lowercase letters. `strict: true` makes sure there is at least one of each. The length is 12 by default.

```bash
node password-generator.js
```

```
Your password: "96^vA/)X^p9
A longer one: 0<3%59y>:shX!]OV?!dd
```

The passwords change every time.

## 5. Email sender

`email-sender.js` sends an email to myself with `nodemailer` and Gmail, like in the w3schools example:

- `createTransport()` with the Gmail service, my address and an app password
- `mailOptions` with `from`, `to`, `subject` and `text` (`to` is my own address)
- `sendMail()` sends it and logs "Email sent" or the error

Gmail doesn't accept the normal password, so I created an app password on https://myaccount.google.com/apppasswords (2-step verification has to be on).

As asked in the instructions, my personal information is not on GitHub. My address and app password are in a `.env` file, which is in `.gitignore`. Only `.env.example` is pushed, with fake values.

```bash
cp .env.example .env
```

```
EMAIL_USER=my.address@gmail.com
EMAIL_PASS=the-app-password
```

```bash
node email-sender.js
```

If `EMAIL_USER` or `EMAIL_PASS` is missing, the script stops and says what to add.

## Files

- `hello-world.js`: exercise 1
- `server.js`: exercise 2
- `file-system.js` and `welcome.txt`: exercise 3
- `password-generator.js`: exercise 4
- `email-sender.js` and `.env.example`: exercise 5
