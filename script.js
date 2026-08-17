/* =========================================
   THE CASE OF THE MISSING MOOD
========================================= */


/* =========================================
   SCREEN SYSTEM
========================================= */

const screens = [
  ...document.querySelectorAll(".screen")
];


let mood = 0;


const moodValue =
  document.getElementById("mood-value");

const moodMeter =
  document.getElementById("mood-meter");


/* =========================================
   MUSIC
========================================= */

const music =
  document.getElementById(
    "background-music"
  );


let musicStarted = false;


/*
  Music starts after the user presses
  START INVESTIGATION.

  This avoids browser autoplay restrictions.
*/

function startMusic() {

  if (musicStarted) {
    return;
  }

  musicStarted = true;

  music.volume = 0.28;

  music.play().catch(() => {

    musicStarted = false;

  });

}


/* =========================================
   SHOW SCREEN
========================================= */

function show(id) {

  screens.forEach(screen => {

    screen.classList.remove(
      "active"
    );

  });


  const target =
    document.getElementById(
      "screen-" + id
    );


  if (!target) {
    return;
  }


  target.classList.add(
    "active"
  );


  window.scrollTo({
    top: 0,
    behavior: "instant"
  });


  /*
    If the user has already interacted,
    keep music alive.
  */

  if (
    musicStarted &&
    music.paused
  ) {

    music.play().catch(() => {});

  }


  if (id === "games") {

    startCatch();

  }

}


/* =========================================
   START INVESTIGATION
========================================= */

document
  .getElementById(
    "start-investigation"
  )
  .addEventListener(
    "click",
    () => {

      startMusic();

      show("victim");

    }
  );


/* =========================================
   GENERAL NAVIGATION
========================================= */

document
  .querySelectorAll("[data-next]")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        show(
          button.dataset.next
        );

      }
    );

  });


/* =========================================
   MOOD SYSTEM
========================================= */

function addMood(amount) {

  mood += amount;


  if (mood < 0) {
    mood = 0;
  }


  if (mood > 100) {
    mood = 100;
  }


  moodValue.textContent =
    mood + "%";


  moodMeter.style.width =
    mood + "%";

}


/* =========================================
   FLASH
========================================= */

function flash() {

  const flashElement =
    document.getElementById(
      "flash"
    );


  flashElement.style.transition =
    "none";


  flashElement.style.opacity =
    ".12";


  requestAnimationFrame(() => {

    flashElement.style.transition =
      "opacity .35s";

    flashElement.style.opacity =
      "0";

  });

}


/* =========================================
   TOAST
========================================= */

function toast(text) {

  const toastElement =
    document.getElementById(
      "toast"
    );


  toastElement.textContent =
    text;


  toastElement.classList.add(
    "toast-show"
  );


  setTimeout(() => {

    toastElement.classList.remove(
      "toast-show"
    );

  }, 1800);

}


/* =========================================
   SUSPECTS
========================================= */

document
  .querySelectorAll(".suspect")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const result =
          document.getElementById(
            "suspect-result"
          );


        const messages = {

          overthinking:
            "INTERESTING. Overthinking has a very strong motive... and an excellent lawyer.",

          badmood:
            "Too obvious. Bad Mood is definitely hiding something.",

          conversation:
            "CLASSIFIED. The suspect refuses to comment. Very suspicious."

        };


        result.textContent =
          messages[
            button.dataset.suspect
          ];


        addMood(3);

        flash();


        setTimeout(() => {

          result.textContent +=
            " → But we still need a physical clue.";

        }, 700);


        setTimeout(() => {

          show("search");

        }, 1500);

      }
    );

  });


/* =========================================
   HIDDEN CLUE
========================================= */

const room =
  document.getElementById(
    "dark-room"
  );


const flashlight =
  document.getElementById(
    "flashlight"
  );


let found =
  new Set();


const clues = [

  ...room.querySelectorAll(".clue"),

  document.getElementById(
    "real-clue"
  )

];


room.addEventListener(
  "pointermove",
  event => {

    const rect =
      room.getBoundingClientRect();


    flashlight.style.left =
      (
        event.clientX -
        rect.left
      ) + "px";


    flashlight.style.top =
      (
        event.clientY -
        rect.top
      ) + "px";


    clues.forEach(
      (clue, index) => {

        const clueRect =
          clue.getBoundingClientRect();


        const distance =
          Math.hypot(

            event.clientX -
            (
              clueRect.left +
              clueRect.width / 2
            ),

            event.clientY -
            (
              clueRect.top +
              clueRect.height / 2
            )

          );


        if (distance < 85) {

          clue.style.opacity =
            ".9";


          clue.style.filter =
            "none";


          if (!found.has(index)) {

            found.add(index);


            document
              .getElementById(
                "search-status"
              )
              .innerHTML =
              `CLUES FOUND: <b>${found.size} / 5</b>`;


            addMood(2);

            flash();

          }

        }

      }

    );

  }
);


/* =========================================
   REAL CLUE
========================================= */

document
  .getElementById(
    "real-clue"
  )
  .addEventListener(
    "click",
    () => {

      if (found.size < 5) {

        toast(
          "Find all the clues first."
        );

        return;

      }


      toast(
        "PHYSICAL EVIDENCE ACQUIRED"
      );


      document
        .getElementById(
          "search-next"
        )
        .classList.remove(
          "hidden"
        );

    }
  );


document
  .getElementById(
    "search-next"
  )
  .addEventListener(
    "click",
    () => {

      show("twist");

    }
  );


/* =========================================
   MINI GAME 01
========================================= */

function startCatch() {

  const zone =
    document.getElementById(
      "catch-zone"
    );


  const score =
    document.getElementById(
      "catch-score"
    );


  zone.innerHTML = "";


  let caught = 0;


  const items = [
    "✨",
    "💛",
    "🌙",
    "🍿",
    "😂",
    "🎧",
    "🍟",
    "🦆",
    "🧠",
    "😵‍💫",
    "📱"
  ];


  function spawn() {

    if (caught >= 8) {
      return;
    }


    const element =
      document.createElement(
        "button"
      );


    element.className =
      "target";


    const good =
      Math.random() > 0.23;


    element.textContent =
      good
        ? items[
            Math.floor(
              Math.random() * 8
            )
          ]
        : items[
            8 +
            Math.floor(
              Math.random() * 3
            )
          ];


    if (!good) {

      element.classList.add(
        "bad"
      );

    }


    element.style.left =
      (5 + Math.random() * 85)
      + "%";


    element.style.top =
      (5 + Math.random() * 85)
      + "%";


    zone.appendChild(
      element
    );


    element.onclick = () => {

      if (good) {

        caught++;


        addMood(5);


        score.textContent =
          `${caught} / 8`;


        element.remove();


        spawn();


        flash();


        if (caught === 8) {

          score.textContent =
            "✓ RECOVERY CHECKPOINT PASSED";


          setTimeout(
            () => nextGame(2),
            700
          );

        }

      }

      else {

        toast(
          "OVERTHINKING DETECTED."
        );


        addMood(-2);


        element.remove();


        spawn();

      }

    };


    setTimeout(
      () => {

        if (element.isConnected) {
          element.remove();
        }

        spawn();

      },
      1700
    );

  }


  spawn();

  spawn();

}


/* =========================================
   GAME SWITCH
========================================= */

function nextGame(number) {

  document
    .querySelectorAll(".game")
    .forEach(game => {

      game.classList.remove(
        "active-game"
      );

    });


  if (number === 2) {

    document
      .getElementById(
        "game-button"
      )
      .classList.add(
        "active-game"
      );

  }


  if (number === 3) {

    document
      .getElementById(
        "game-generator"
      )
      .classList.add(
        "active-game"
      );

  }

}


/* =========================================
   GAME 02
========================================= */

const dontButton =
  document.getElementById(
    "dont-button"
  );


const buttonMessage =
  document.getElementById(
    "button-message"
  );


let clicks = 0;


dontButton.addEventListener(
  "click",
  () => {

    clicks++;

    flash();


    if (clicks === 1) {

      buttonMessage.textContent =
        "I knew you would.";

    }


    else if (clicks === 2) {

      buttonMessage.textContent =
        "This button was specifically instructed not to be pressed.";

    }


    else if (clicks === 3) {

      buttonMessage.textContent =
        "Okay. One last time.";

      dontButton.style.transform =
        "translate(60px,-35px) rotate(8deg)";

    }


    else if (clicks === 4) {

      buttonMessage.textContent =
        "STOP CHASING IT.";

      dontButton.style.transform =
        "translate(-70px,45px) rotate(-12deg)";

    }


    else {

      buttonMessage.textContent =
        "Fine. You win. +15% mood.";

      addMood(15);

      dontButton.disabled =
        true;


      setTimeout(
        () => nextGame(3),
        900
      );

    }

  }
);


/* =========================================
   GAME 03
========================================= */

let selectedIngredients = [];


document
  .querySelectorAll(
    "[data-ingredient]"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const ingredient =
          button.dataset.ingredient;


        if (
          selectedIngredients.includes(
            ingredient
          )
        ) {

          selectedIngredients =
            selectedIngredients.filter(
              item =>
                item !== ingredient
            );


          button.classList.remove(
            "selected"
          );

        }

        else if (
          selectedIngredients.length < 2
        ) {

          selectedIngredients.push(
            ingredient
          );

          button.classList.add(
            "selected"
          );

        }


        if (
          selectedIngredients.length === 2
        ) {

          const good =
            (
              selectedIngredients.includes(
                "music"
              ) &&
              selectedIngredients.includes(
                "chaos"
              )
            )
            ||
            (
              selectedIngredients.includes(
                "food"
              ) &&
              selectedIngredients.includes(
                "music"
              )
            )
            ||
            (
              selectedIngredients.includes(
                "sleep"
              ) &&
              selectedIngredients.includes(
                "food"
              )
            );


          document
            .getElementById(
              "machine-status"
            )
            .textContent =
            "PROCESSING...";


          document
            .getElementById(
              "machine-result"
            )
            .textContent =
            "Reconstructing mood...";


          setTimeout(
            () => {

              document
                .getElementById(
                  "machine-status"
                )
                .textContent =
                good
                  ? "MOOD SIGNATURE MATCHED"
                  : "UNEXPECTED RESULT";


              document
                .getElementById(
                  "machine-result"
                )
                .textContent =
                good
                  ? "This combination is suspiciously effective."
                  : "Not bad. But let's try again.";


              addMood(
                good
                  ? 30
                  : 12
              );


              flash();


              if (
                good ||
                mood >= 90
              ) {

                document
                  .getElementById(
                    "finish-games"
                  )
                  .classList.remove(
                    "hidden"
                  );

              }

            },
            800
          );

        }

      }
    );

  });


/* =========================================
   FINISH GAMES
========================================= */

document
  .getElementById(
    "finish-games"
  )
  .addEventListener(
    "click",
    () => {

      show("final");

    }
  );


/* =========================================
   SECRET CASE
========================================= */

document
  .getElementById(
    "secret-case"
  )
  .addEventListener(
    "click",
    () => {

      show("secret");

    }
  );


/* =========================================
   ARREST HUSSEIN
========================================= */

document
  .getElementById(
    "arrest"
  )
  .addEventListener(
    "click",
    () => {

      flash();

      toast(
        "ARREST CONFIRMED"
      );


      setTimeout(
        () => {

          show("arrest");

        },
        800
      );

    }
  );


/* =========================================
   ARREST → NEW EVIDENCE
========================================= */

document
  .getElementById(
    "arrest-evidence"
  )
  .addEventListener(
    "click",
    () => {

      flash();

      show(
        "arrest-evidence"
      );

    }
  );


/* =========================================
   ARREST → COMFORT
========================================= */

document
  .getElementById(
    "arrest-reveal"
  )
  .addEventListener(
    "click",
    () => {

      show(
        "arrest-reveal"
      );

    }
  );


/* =========================================
   ARREST → LAST FILE
========================================= */

document
  .getElementById(
    "open-last-file"
  )
  .addEventListener(
    "click",
    () => {

      flash();

      show(
        "last-file"
      );

    }
  );


/* =========================================
   ARREST FINAL
========================================= */

document
  .getElementById(
    "final-hug"
  )
  .addEventListener(
    "click",
    () => {

      toast(
        "CASE CLOSED FOR REAL ❤️"
      );


      setTimeout(
        () => {

          /*
            Keep the music playing.
            Return to a clean final screen.
          */

          show("final");

        },
        1200
      );

    }
  );


/* =========================================
   LET HIM GO
========================================= */

document
  .getElementById(
    "release"
  )
  .addEventListener(
    "click",
    () => {

      flash();

      toast(
        "RELEASE APPROVED"
      );


      setTimeout(
        () => {

          show("release");

        },
        800
      );

    }
  );


/* =========================================
   RELEASE → SIGNAL
========================================= */

document
  .getElementById(
    "follow-signal"
  )
  .addEventListener(
    "click",
    () => {

      flash();

      show(
        "signal"
      );

    }
  );


/* =========================================
   SIGNAL → FINAL
========================================= */

document
  .getElementById(
    "signal-end"
  )
  .addEventListener(
    "click",
    () => {

      show(
        "release-final"
      );

    }
  );