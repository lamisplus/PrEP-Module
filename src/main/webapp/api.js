export const url =
  process.env.NODE_ENV === "development"
    ? "http://localhost:8789/api/v1/"
    : "/api/v1/";
export const token =
  process.env.NODE_ENV === "development"
    ? "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJndWVzdEBsYW1pc3BsdXMub3JnIiwiYXV0aCI6IlN1cGVyIEFkbWluLFJERSIsImV4cCI6MTc5MzEyMDY0MiwibmFtZSI6Ikd1ZXN0IEd1ZXN0In0.k5cL-kFiWp1U9bf7Zbn0MROlWFJuSZ21182BEtUnZvg03GREPiYYvnV8vJxOOjEFi0VDe_7n8YyW-VzaR4xMHA"
    : new URLSearchParams(window.location.search).get("jwt");

export const wsUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:8000/websocket"
    : "/websocket";
