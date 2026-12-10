export const url =
  process.env.NODE_ENV === "development"
    ? "http://localhost:8789/api/v1/"
    : "/api/v1/";
export const token =
  process.env.NODE_ENV === "development"
    ? "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJndWVzdEBsYW1pc3BsdXMub3JnIiwiYXV0aCI6IlN1cGVyIEFkbWluLFJERSIsImV4cCI6MTc5NjkyNzU5NSwibmFtZSI6Ikd1ZXN0IEd1ZXN0In0.pTk-cz915Qmbo-5rZkiu3meQOd6ShdCUFIb6XRhB1IRId9M4IV3QeFpWsw4DBkXO3C5i0FCGZ9qiP7EyvJAMGg"
    : new URLSearchParams(window.location.search).get("jwt");

export const wsUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:8000/websocket"
    : "/websocket";
