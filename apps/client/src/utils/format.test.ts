import { formatBytes, formatTime } from "./format";

describe("formatBytes", () => {
  it("reports bytes below 1 KB without a unit conversion", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1023)).toBe("1023 B");
  });

  it("formats kilobytes with two decimal places", () => {
    expect(formatBytes(1024)).toBe("1.00 KB");
    expect(formatBytes(1536)).toBe("1.50 KB");
  });

  it("formats megabytes with two decimal places", () => {
    expect(formatBytes(1024 * 1024)).toBe("1.00 MB");
    expect(formatBytes(1.5 * 1024 * 1024)).toBe("1.50 MB");
  });

  it("formats gigabytes with two decimal places", () => {
    expect(formatBytes(1024 ** 3)).toBe("1.00 GB");
    expect(formatBytes(1.5 * 1024 ** 3)).toBe("1.50 GB");
  });

  it("formats terabytes with two decimal places", () => {
    expect(formatBytes(1024 ** 4)).toBe("1.00 TB");
    expect(formatBytes(2 * 1024 ** 4)).toBe("2.00 TB");
  });
});

describe("formatTime", () => {
  it("reports milliseconds below 1 second without a unit conversion", () => {
    expect(formatTime(0)).toBe("0 ms");
    expect(formatTime(500)).toBe("500 ms");
    expect(formatTime(999)).toBe("999 ms");
  });

  it("formats seconds with two decimal places", () => {
    expect(formatTime(1000)).toBe("1.00 s");
    expect(formatTime(1500)).toBe("1.50 s");
  });

  it("formats minutes with two decimal places", () => {
    expect(formatTime(60 * 1000)).toBe("1.00 min");
    expect(formatTime(1.5 * 60 * 1000)).toBe("1.50 min");
  });

  it("formats hours with two decimal places", () => {
    expect(formatTime(60 * 60 * 1000)).toBe("1.00 h");
    expect(formatTime(2 * 60 * 60 * 1000)).toBe("2.00 h");
  });
});
