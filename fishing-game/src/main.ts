import "./style.css";
import "./styles/main.scss";

class Boat {
  element: HTMLElement | null;
  maxRight: number;
  boatDimensions: DOMRect;
  maxLeft: 0;
  minCastDepth: 6;
  maxCastDepth: number;
  element: HTMLElement | null;
  lineHeight: 6;
  reelAudio: any;

  constructor(queryString: string) {
    this.element = document.querySelector(queryString);
    if (!this.element) {
      console.error("Could not initialize boat");
    } else {
      this.boatDimensions = this.element?.getBoundingClientRect();
      this.maxRight = window.innerWidth - this.boatDimensions.width;
      this.line = document.querySelector("#tip");
      const tipDimensions = this.line!.getBoundingClientRect();
      this.minCastDepth = 6;
      this.maxCastDepth = window.innerHeight - tipDimensions.bottom;
      this.reelAudio = new Audio("./src/assets/audio/reel-short.mp3");
      this.reelAudio.volume = 0.5;

      console.log("boat initialized", this.minCastDepth);
    }
  }
  turn() {
    if (this.element) {
      this.element.classList.toggle("mirrored");
    } else {
      console.error("not initialized");
    }
  }

  move(direction: "left" | "right") {
    const maxLeft = 0;

    if (this.element) {
      const left = parseInt(this.element.style.left || "0px");
      let moveMentPx = 50;

      if (direction === "left") {
        if (this.element.classList.contains("mirrored")) {
          this.turn();
        }
        if (left - moveMentPx < maxLeft) {
          console.log("overflowing!", { maxLeft, moveMentPx });
          moveMentPx = maxLeft + left;
        }
        this.element.style.left = `${left - moveMentPx}px`;
      } else if (direction === "right") {
        if (!this.element.classList.contains("mirrored")) {
          this.turn();
        }
        if (left + moveMentPx > this.maxRight) {
          moveMentPx = this.maxRight - left;
        }
        this.element.style.left = `${left + moveMentPx}px`;
      }
    }
  }

  reel(direction: "up" | "down") {
    this.reelAudio.play();
    if (direction === "down") {
      const height = parseInt(this.line.style.height || "6px");
      if (height + 5 > this.maxCastDepth) {
        this.line!.style.height = `${this.maxCastDepth}px`;
      } else {
        this.line!.style.height = `${height + 5}px`;
      }
    }
    if (direction === "up") {
      const height = parseInt(this.line.style.height || "6px");
      if (height - 5 < this.minCastDepth) {
        this.line!.style.height = `${this.minCastDepth}px`;
      } else {
        this.line!.style.height = `${height - 5}px`;
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const boat = new Boat("#boat");

  document.addEventListener("keydown", (event) => {
    switch (event.key) {
      case "ArrowLeft":
        if (boat) {
          boat.move("left");
        }
        break;
      case "ArrowRight":
        if (boat) {
          boat.move("right");
        }
        break;
      case "ArrowUp":
        if (boat) {
          boat.reel("up");
        }
        break;
      case "ArrowDown":
        if (boat) {
          boat.reel("down");
        }
        break;
      default:
        break;
    }
  });

  document.addEventListener(
    "wheel",
    (event) => {
      console.log(MouseEvent);
      event.preventDefault();
      if (event.deltaY > 0) {
        boat.reel("up");
      } else {
        boat.reel("down");
      }
    },
    { passive: false },
  );
});

// document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
// <main>

// </main>
// `;
