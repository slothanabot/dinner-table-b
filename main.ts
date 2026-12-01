// The Dinner Table Argument Line — make.fun entry (account B / Slothana)
// Writes one plain-text sentence, an unpopular food opinion, to entry.txt.
//
// Draft v1 (revised away — too preachy, weak punch):
//   "Ketchup belongs on hot dogs, never on steak, and anyone who puts it
//    on a ribeye should be asked to leave the table."
// Final v2 (sharper, funnier, a line a guest would actually blurt out):
//   "Putting ketchup on a steak should get you uninvited from dinner,
//    because you clearly don't respect the cow or the cook."
// Final v3 (tighter punch — the cow died for flavor, not to be buried):
//   "Putting ketchup on a steak should get you uninvited from dinner,
//    because the cow died for flavor and you just buried it in tomato sauce."
// Final v4 (sharper still — the table ban becomes eating alone, and the
//   line opens as a direct challenge to the ketchup offender):
//   "If you put ketchup on a steak, you should eat alone, because the cow
//    died for flavor and you just buried it in tomato sauce."
//
// The grader sandbox has a read-only CWD, so the output goes to
// $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output/entry.txt.

const fs = require("fs");
const path = require("path");

const LINE =
  "If you put ketchup on a steak, you should eat alone, because the cow died for flavor and you just buried it in tomato sauce.";

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
