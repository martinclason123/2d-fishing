import "./style.css";
import "./styles/main.scss";

class Boat {
  element: HTMLElement | null;

  constructor(queryString: string) {
    this.element = document.querySelector(queryString);
    if (!this.element) {
      console.error("Could not initialize boat");
    } else {
      console.log("boat initialized", this.element);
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
    const maxRight = 5000;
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
        if (left + moveMentPx > maxRight) {
          moveMentPx = maxRight - left;
        }
        this.element.style.left = `${left + moveMentPx}px`;
      }
    }
  }
}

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
    default:
      break;
  }
});

// document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
// <main>

// </main>
// `;
