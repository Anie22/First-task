function statement_check() {
  "Use-Strict";

  const get_word = require("prompt-sync");
  const get_statement = get_word();

  let enter_value = get_statement("Enter a value: ").trim();

  if (NaN(enter_value)) {
    console.log("string not allowed");
  }

  if (enter_value >= 70 && enter_value <= 100) {
    console.log("Excellent");
  } else if (enter_value >= 60 && enter_value <= 69) {
    console.log("Very good");
  } else if (enter_value >= 50 && enter_value <= 59) {
    console.log("Good");
  } else if (enter_value >= 40 && enter_value <= 49) {
    console.log("Poor");
  } else if (enter_value >= 0 && enter_value <= 39) {
    console.log("Very poor");
  } else {
    console.log("Very poor");
  }
}

statement_check();
