# Tension Lab

People often pick the smallest subject available to say the biggest thing they mean.

"It's kind of late for coffee though, right?" could be about caffeine. In the first exercise it's a person checking whether the other wants the evening to end. Later, two people can't agree on dinner, and "we always do Thai" is about the "always".

There are six ways to practise. You work out what a conversation is really about, say one thing at three levels of directness, spot the stand-in for the real argument, fix a flat line, find where a chat died, or talk to an AI that stays in character and then coaches you.

Talking this way protects both people, because either can pretend it was only about coffee. It also means you can be wrong and never find out. The app has the same problem. I wrote the conversations and decided what they meant, so it's teaching my reading, and somebody who hears it differently isn't necessarily mistaken.

| Mode | What you do | Items |
|---|---|---|
| Decode | Read a conversation and pick what it's really about | 6 |
| Translate | Say what you mean at three levels of directness | 5 |
| Proxy | Spot an argument about one thing that is really about another | 3 |
| Rewrite | Make a flat line more interesting | 8 |
| Diagnose | Find where a conversation died | 8 |
| Spar | Talk to an AI that stays in character and then coaches you | 10 |

## Run it

The app is one React component, `App.jsx`. Put it in any React project, for example one made with `npm create vite@latest`, and render it.

Spar needs your own Anthropic API key. It asks for the key once, keeps it in your browser and sends it only to Anthropic. The other five modes work without one.

## License

All rights reserved. See [LICENSE](LICENSE).
