import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import GlassOrb from "./GlassOrb";

test("完成した姿では、ガラス玉の絵が出る", () => {
  const { container } = render(<GlassOrb stage={4} quizId={15} />);
  expect(container.querySelector(".glass-art")).not.toBeNull();
});

test("ヒントが2つのときは、まだ絵が出ない", () => {
  const { container } = render(<GlassOrb stage={2} quizId={15} />);
  expect(container.querySelector(".glass-art")).toBeNull();
});
