# Demo video script (temple version, about 2:55, hard limit 3:00)

Record at 1080p, English interface, browser zoom 100%. Move the mouse slowly. Put the strongest moments early. The old recording (`docs/compass-qimen-divination-demo.mp4`) shows the previous look and must be replaced.

Core message: this is not a random draw. Your time, place, facing and question all change the chart, and the app shows how.

| Time | Show | Say (short) |
|---|---|---|
| 0:00-0:12 | Title page at night: layered smoke and ground mist, spirit lights floating, teal ghost-fire lanterns, yellow talismans swaying (decorative, inspired by Taiwanese temple culture), lacquer wood, gold title | "In a Taiwanese temple you shake a bamboo tube, a paper slip falls out, and someone helps you read it. This is that, on the web." |
| 0:12-0:28 | Drag the compass to a direction. Type a real question. Toggle EN / 中 once | "I give it four things: time, place, the way I face, and my question. All of it runs in the browser. No server, no built-in AI." |
| 0:28-0:45 | Press Shake the Tube. The tube shakes while each input is read out | "It does not just pick a slip. It reads each input out, one by one." |
| 0:45-1:15 | Reading panel. Scroll slowly: time, place, facing, question hash, fallen gate, star, deity, trend sum | "If the gate is Death or Fright, linger on the pale blue ghost fire on the tile and the faint blue edge: it marks that gate. Point at the sealing stamp on a void palace and the torn talisman burning blue on the Death or Fright tile. Here is the work. The hour sets the gate. Place and facing turn the wheel. My question is hashed in. A star and a deity adjust the result. Trend is 6 plus 2 plus 1 plus 0, so 9." |
| 1:15-1:40 | **Eight facings ring.** Tap two other facings, show the gate and grade change. | "Same time, same place, same question. Only the facing changes, and the chart changes. This is real analysis, not a random draw." |
| 1:40-2:00 | **You and the matter.** Point to the You and Matter marks and the muted Void palaces. Read the row. | "This mark is me. This mark is the matter I asked about. The app reads how they relate: one feeds the other, or one holds the other back." |
| 2:00-2:12 | Point at the grade box and the gate nature line | "The gate is only the starting point. The final grade can be better or worse. Not every slip is bad." |
| 2:12-2:35 | **Jiaobei.** Slip falls. Throw the moon blocks. Show one non-holy throw, press Ask again with a new slip, stop at a holy throw. | "In a temple you ask the deity: is this slip for me? If the answer is no, I ask again and another slip falls. Three tries at most." |
| 2:35-2:45 | Zoom on the final slip: number, grade, verse, seal, cipher. Press Copy, paste into an AI chat. | "The slip keeps one small doubt, and its meaning stays sealed in a cipher. One click copies a prompt, and any AI can be the temple keeper." |
| 2:45-2:52 | Copy link, open it in a new tab: same final slip. | "Same link, same slip, anywhere." |
| 2:52-3:00 | `.kiro` folder, then `npm test` with all tests passing. | "Built with Kiro. Specs and steering first, then code. Hooks and 31 tests keep it honest." |

If it runs long, cut the gate nature line (2:00-2:12) first, then the link demo.

## Before you record
- Use a question that reads naturally, such as "Should I sign this partnership?".
- Cast a few times first. Pick a take whose grade is high but whose suspicion is not zero. Also pick a take where the first jiaobei throw is not holy, so the redraw shows. The throws are fixed by the link, so once you find a good take, copy its link and reuse it.
- Open the AI chat in another tab and test the paste once.
- Check the `.kiro` claims are true: specs R11 (visible analysis), R12 (temple tone), R13 (eight facings), R14 (you and the matter) and R15 (jiaobei) were written before the code. Check the current test count with `npm test` and say that number.
- Upload the new video and update the link in `docs/SUBMISSION.md`.
