# Sneha Choudhary – Portfolio

Personal portfolio of Sneha Choudhary, a full-stack and back-end developer open to freelance work and internships.

## Features

- Projects with screenshots and architecture diagrams
- Interactive demo of duplicate-payment protection (simulation)
- “Ask about Sneha” chatbot with built-in answers and optional AI replies
- Contact form that saves to Google Sheets and sends an email alert
- Sample business site (fictional dental clinic)
- Responsive layout with 3D effects, in red and black

## Tech stack

HTML, CSS, JavaScript, Google Apps Script, Node.js and Express (optional chat server)

## Run locally

```bash
git clone https://github.com/snehchoudhary/sneha-portfolio.git
cd sneha-portfolio
python -m http.server 8000
```

Open http://localhost:8000.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Main page |
| `style.css` | Styles |
| `chat.js` | Chatbot widget |
| `chat-server/` | Optional server for AI replies |
| `sample-clinic.html` | Concept business site |

## Enable AI chat (optional)

1. Deploy `chat-server/` as a Node web service.
2. Set the `ANTHROPIC_API_KEY` and `ALLOWED_ORIGIN` environment variables.
3. Set `API_URL` in `chat.js` to the service address followed by `/chat`.

Never commit the API key.

## Contact

- Email: choudharysneha409@gmail.com
- [LinkedIn](https://www.linkedin.com/in/sneha-choudhary-58a5552a8/)
- [GitHub](https://github.com/snehchoudhary)
