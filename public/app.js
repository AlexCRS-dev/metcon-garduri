/* METCON – aplicația: stare, interfață, costuri, documente */
{
const LOGO_DEF = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIxOCA0NTMgMjE0MCA1MzIiPjxwb2x5Z29uIGZpbGw9IiMzODNFNDIiIHBvaW50cz0iMjU4LDUwMyA1ODYsODMzIDU0Nyw4NzIgMzE1LDY0NSAzMTUsOTQ1IDI1OCw5NDUiLz48cG9seWdvbiBmaWxsPSIjMzgzRTQyIiBwb2ludHM9IjI3Myw0OTMgMzYwLDQ5MyA1OTAsNzIzIDU0Nyw3NjYiLz48cG9seWdvbiBmaWxsPSIjMzgzRTQyIiBwb2ludHM9IjczMiw0OTMgODIwLDQ5MyA2MDAsNzA3IDU1OCw2NjUiLz48cG9seWdvbiBmaWxsPSIjMkY4Q0ZGIiBwb2ludHM9IjgzNSw1MDUgODM1LDU5MCA2MDEsODIzIDU1OCw3ODAiLz48cG9seWdvbiBmaWxsPSIjMkY4Q0ZGIiBwb2ludHM9IjMzMSw2ODcgMzg4LDc0NCAzODgsOTQ1IDMzMSw5NDUiLz48cG9seWdvbiBmaWxsPSIjMzgzRTQyIiBwb2ludHM9IjcwNSw3NDUgNzYyLDY4OCA3NjIsOTQ1IDcwNSw5NDUiLz48cG9seWdvbiBmaWxsPSIjMzgzRTQyIiBwb2ludHM9Ijc3OCw2NjggODM1LDYxMSA4MzUsOTQ1IDc3OCw5NDUiLz48cGF0aCBmaWxsPSIjMzgzRTQyIiBkPSJNOTgwLjAgNzUyLjBWNTM1LjBIMTA1OS4xNjcxNTExNjI3OTA2TDExMDYuNzkzNjA0NjUxMTYyNyA2NjAuMjE2NTY5NzY3NDQxOEgxMTA5LjAwMTQ1MzQ4ODM3MjFMMTE1Ni4zMTI1IDUzNS4wSDEyMzUuNDc5NjUxMTYyNzkwNlY3NTIuMEgxMTc4LjcwNjM5NTM0ODgzNzNWNjE1LjQyODc3OTA2OTc2NzRIMTE3Ni40OTg1NDY1MTE2Mjc5TDExMjYuMzQ4ODM3MjA5MzAyMiA3NTIuMEgxMDg3LjIzODM3MjA5MzAyMzFMMTAzNy40MDQwNjk3Njc0NDE4IDYxNS40Mjg3NzkwNjk3Njc0SDEwMzQuODgwODEzOTUzNDg4M1Y3NTIuMFpNMTI4Mi4xNjg2MDQ2NTExNjI3IDc1Mi4wVjUzNS4wSDE0NDguMDcyNjc0NDE4NjA0N1Y1NzguODQxNTY5NzY3NDQxOEgxMzQxLjE0OTcwOTMwMjMyNTZWNjIxLjEwNjEwNDY1MTE2MjhIMTQzMS4zNTYxMDQ2NTExNjI3VjY2NC4wMDE0NTM0ODgzNzIxSDEzNDEuMTQ5NzA5MzAyMzI1NlY3MDguMTU4NDMwMjMyNTU4MUgxNDQ4LjA3MjY3NDQxODYwNDdWNzUyLjBaTTE1MzUuNDQ5MTI3OTA2OTc2NiA3NTIuMFY1ODEuMDQ5NDE4NjA0NjUxMUgxNDcwLjc5MDY5NzY3NDQxODRWNTM1LjBIMTY1OS40MDQwNjk3Njc0NDE4VjU4MS4wNDk0MTg2MDQ2NTExSDE1OTQuNDMwMjMyNTU4MTM5M1Y3NTIuMFpNMTc4Mi43MzY5MTg2MDQ2NTEgNzU0LjUyMzI1NTgxMzk1MzVRMTc1Ni4yNDI3MzI1NTgxMzkzIDc1NC41MjMyNTU4MTM5NTM1IDE3MzguNDIyMjM4MzcyMDkyOCA3NTEuMzY5MTg2MDQ2NTExN1ExNzIwLjYwMTc0NDE4NjA0NjMgNzQ4LjIxNTExNjI3OTA2OTggMTcwOS41NjI0OTk5OTk5OTk4IDc0MC42NDUzNDg4MzcyMDkzUTE2OTguNTIzMjU1ODEzOTUzMyA3MzMuMDc1NTgxMzk1MzQ4OSAxNjkyLjY4ODIyNjc0NDE4NTggNzIwLjQ1OTMwMjMyNTU4MTNRMTY4Ni44NTMxOTc2NzQ0MTg0IDcwNy44NDMwMjMyNTU4MTM5IDE2ODQuODAzMDUyMzI1NTgxMSA2ODguNzYwOTAxMTYyNzkwN1ExNjgyLjc1MjkwNjk3Njc0NCA2NjkuNjc4Nzc5MDY5NzY3NCAxNjgyLjc1MjkwNjk3Njc0NCA2NDMuNVExNjgyLjc1MjkwNjk3Njc0NCA2MTcuMzIxMjIwOTMwMjMyNiAxNjg0LjgwMzA1MjMyNTU4MTEgNTk4LjIzOTA5ODgzNzIwOTNRMTY4Ni44NTMxOTc2NzQ0MTg0IDU3OS4xNTY5NzY3NDQxODYxIDE2OTIuNTMwNTIzMjU1ODE0IDU2Ni41NDA2OTc2NzQ0MTg3UTE2OTguMjA3ODQ4ODM3MjA5MiA1NTMuOTI0NDE4NjA0NjUxMSAxNzA5LjQwNDc5NjUxMTYyNzkgNTQ2LjM1NDY1MTE2Mjc5MDdRMTcyMC42MDE3NDQxODYwNDYzIDUzOC43ODQ4ODM3MjA5MzAyIDE3MzguNDIyMjM4MzcyMDkyOCA1MzUuNjMwODEzOTUzNDg4M1ExNzU2LjI0MjczMjU1ODEzOTMgNTMyLjQ3Njc0NDE4NjA0NjUgMTc4Mi43MzY5MTg2MDQ2NTEgNTMyLjQ3Njc0NDE4NjA0NjVRMTc5My4xNDUzNDg4MzcyMDkyIDUzMi40NzY3NDQxODYwNDY1IDE4MDQuMTg0NTkzMDIzMjU1NyA1MzMuMTA3NTU4MTM5NTM0OFExODE1LjIyMzgzNzIwOTMwMjIgNTMzLjczODM3MjA5MzAyMzMgMTgyNS42MzIyNjc0NDE4NjAyIDUzNS4xNTc3MDM0ODgzNzIxUTE4MzYuMDQwNjk3Njc0NDE4NCA1MzYuNTc3MDM0ODgzNzIwOSAxODQzLjkyNTg3MjA5MzAyMzEgNTM4LjE1NDA2OTc2NzQ0MThWNTc5LjQ3MjM4MzcyMDkzMDJRMTgzMi4yNTU4MTM5NTM0ODgzIDU3OC41MjYxNjI3OTA2OTc2IDE4MjMuNDI0NDE4NjA0NjUxMiA1NzcuODk1MzQ4ODM3MjA5MlExODE0LjU5MzAyMzI1NTgxNCA1NzcuMjY0NTM0ODgzNzIwOSAxODA4LjI4NDg4MzcyMDkzIDU3Ni45NDkxMjc5MDY5NzY3UTE4MDEuOTc2NzQ0MTg2MDQ2MyA1NzYuNjMzNzIwOTMwMjMyNiAxNzk3LjI0NTYzOTUzNDg4MzYgNTc2LjYzMzcyMDkzMDIzMjZRMTc4MS43OTA2OTc2NzQ0MTg0IDU3Ni42MzM3MjA5MzAyMzI2IDE3NzEuNTM5OTcwOTMwMjMyNCA1NzcuNzM3NjQ1MzQ4ODM3MlExNzYxLjI4OTI0NDE4NjA0NjMgNTc4Ljg0MTU2OTc2NzQ0MTggMTc1NS4yOTY1MTE2Mjc5MDcgNTgyLjQ2ODc1UTE3NDkuMzAzNzc5MDY5NzY3NCA1ODYuMDk1OTMwMjMyNTU4MiAxNzQ2LjYyMjgxOTc2NzQ0MTggNTkzLjM1MDI5MDY5NzY3NDRRMTc0My45NDE4NjA0NjUxMTYyIDYwMC42MDQ2NTExNjI3OTA3IDE3NDMuMTUzMzQzMDIzMjU1NyA2MTIuNzQ3ODE5NzY3NDQxOFExNzQyLjM2NDgyNTU4MTM5NTMgNjI0Ljg5MDk4ODM3MjA5MyAxNzQyLjM2NDgyNTU4MTM5NTMgNjQzLjVRMTc0Mi4zNjQ4MjU1ODEzOTUzIDY2Mi4xMDkwMTE2Mjc5MDcgMTc0My4xNTMzNDMwMjMyNTU3IDY3NC4yNTIxODAyMzI1NTgyUTE3NDMuOTQxODYwNDY1MTE2MiA2ODYuMzk1MzQ4ODM3MjA5MyAxNzQ2LjYyMjgxOTc2NzQ0MTggNjkzLjgwNzQxMjc5MDY5NzhRMTc0OS4zMDM3NzkwNjk3Njc0IDcwMS4yMTk0NzY3NDQxODYxIDE3NTUuMjk2NTExNjI3OTA3IDcwNC42ODg5NTM0ODgzNzIxUTE3NjEuMjg5MjQ0MTg2MDQ2MyA3MDguMTU4NDMwMjMyNTU4MSAxNzcxLjUzOTk3MDkzMDIzMjQgNzA5LjI2MjM1NDY1MTE2MjdRMTc4MS43OTA2OTc2NzQ0MTg0IDcxMC4zNjYyNzkwNjk3Njc0IDE3OTcuMjQ1NjM5NTM0ODgzNiA3MTAuMzY2Mjc5MDY5NzY3NFExODA4LjI4NDg4MzcyMDkzIDcxMC4zNjYyNzkwNjk3Njc0IDE4MjEuODQ3MzgzNzIwOTMgNzA5LjU3Nzc2MTYyNzkwN1ExODM1LjQwOTg4MzcyMDkzIDcwOC43ODkyNDQxODYwNDY1IDE4NDUuMTg3NDk5OTk5OTk5OCA3MDcuNTI3NjE2Mjc5MDY5OFY3NDkuNzkyMTUxMTYyNzkwN1ExODM3LjYxNzczMjU1ODEzOTMgNzUxLjA1Mzc3OTA2OTc2NzQgMTgyNi44OTM4OTUzNDg4MzcgNzUyLjE1NzcwMzQ4ODM3MjFRMTgxNi4xNzAwNTgxMzk1MzQ4IDc1My4yNjE2Mjc5MDY5NzY3IDE4MDQuNjU3NzAzNDg4MzcyMSA3NTMuODkyNDQxODYwNDY1MlExNzkzLjE0NTM0ODgzNzIwOTIgNzU0LjUyMzI1NTgxMzk1MzUgMTc4Mi43MzY5MTg2MDQ2NTEgNzU0LjUyMzI1NTgxMzk1MzVaTTE5NzguOTI4Nzc5MDY5NzY3MiA3NTQuNTIzMjU1ODEzOTUzNVExOTQ5LjI4MDUyMzI1NTgxMzcgNzU0LjUyMzI1NTgxMzk1MzUgMTkzMC4zNTYxMDQ2NTExNjI3IDc1MS4zNjkxODYwNDY1MTE3UTE5MTEuNDMxNjg2MDQ2NTExNSA3NDguMjE1MTE2Mjc5MDY5OCAxOTAwLjcwNzg0ODgzNzIwOSA3NDAuNjQ1MzQ4ODM3MjA5M1ExODg5Ljk4NDAxMTYyNzkwNjcgNzMzLjA3NTU4MTM5NTM0ODkgMTg4NC45Mzc0OTk5OTk5OTk4IDcyMC40NTkzMDIzMjU1ODEzUTE4NzkuODkwOTg4MzcyMDkyOCA3MDcuODQzMDIzMjU1ODEzOSAxODc4LjYyOTM2MDQ2NTExNiA2ODguNzYwOTAxMTYyNzkwN1ExODc3LjM2NzczMjU1ODEzOTMgNjY5LjY3ODc3OTA2OTc2NzQgMTg3Ny4zNjc3MzI1NTgxMzkzIDY0My41UTE4NzcuMzY3NzMyNTU4MTM5MyA2MTcuMzIxMjIwOTMwMjMyNiAxODc4LjYyOTM2MDQ2NTExNiA1OTguMzk2ODAyMzI1NTgxM1ExODc5Ljg5MDk4ODM3MjA5MjggNTc5LjQ3MjM4MzcyMDkzMDIgMTg4NC45Mzc0OTk5OTk5OTk4IDU2Ni42OTg0MDExNjI3OTA3UTE4ODkuOTg0MDExNjI3OTA2NyA1NTMuOTI0NDE4NjA0NjUxMSAxOTAwLjcwNzg0ODgzNzIwOSA1NDYuMzU0NjUxMTYyNzkwN1ExOTExLjQzMTY4NjA0NjUxMTUgNTM4Ljc4NDg4MzcyMDkzMDIgMTkzMC4zNTYxMDQ2NTExNjI3IDUzNS42MzA4MTM5NTM0ODgzUTE5NDkuMjgwNTIzMjU1ODEzNyA1MzIuNDc2NzQ0MTg2MDQ2NSAxOTc4LjkyODc3OTA2OTc2NzIgNTMyLjQ3Njc0NDE4NjA0NjVRMjAwOC41NzcwMzQ4ODM3MjA3IDUzMi40NzY3NDQxODYwNDY1IDIwMjcuNjU5MTU2OTc2NzQzOCA1MzUuNjMwODEzOTUzNDg4M1EyMDQ2Ljc0MTI3OTA2OTc2NzIgNTM4Ljc4NDg4MzcyMDkzMDIgMjA1Ny40NjUxMTYyNzkwNjk3IDU0Ni4zNTQ2NTExNjI3OTA3UTIwNjguMTg4OTUzNDg4MzcyIDU1My45MjQ0MTg2MDQ2NTExIDIwNzMuMDc3NzYxNjI3OTA3IDU2Ni42OTg0MDExNjI3OTA3UTIwNzcuOTY2NTY5NzY3NDQyIDU3OS40NzIzODM3MjA5MzAyIDIwNzkuMjI4MTk3Njc0NDE4NCA1OTguMzk2ODAyMzI1NTgxM1EyMDgwLjQ4OTgyNTU4MTM5NSA2MTcuMzIxMjIwOTMwMjMyNiAyMDgwLjQ4OTgyNTU4MTM5NSA2NDMuNVEyMDgwLjQ4OTgyNTU4MTM5NSA2NjkuNjc4Nzc5MDY5NzY3NCAyMDc5LjIyODE5NzY3NDQxODQgNjg4Ljc2MDkwMTE2Mjc5MDdRMjA3Ny45NjY1Njk3Njc0NDIgNzA3Ljg0MzAyMzI1NTgxMzkgMjA3My4wNzc3NjE2Mjc5MDcgNzIwLjQ1OTMwMjMyNTU4MTNRMjA2OC4xODg5NTM0ODgzNzIgNzMzLjA3NTU4MTM5NTM0ODkgMjA1Ny40NjUxMTYyNzkwNjk3IDc0MC42NDUzNDg4MzcyMDkzUTIwNDYuNzQxMjc5MDY5NzY3MiA3NDguMjE1MTE2Mjc5MDY5OCAyMDI3LjY1OTE1Njk3Njc0MzggNzUxLjM2OTE4NjA0NjUxMTdRMjAwOC41NzcwMzQ4ODM3MjA3IDc1NC41MjMyNTU4MTM5NTM1IDE5NzguOTI4Nzc5MDY5NzY3MiA3NTQuNTIzMjU1ODEzOTUzNVpNMTk3OC45Mjg3NzkwNjk3NjcyIDcxMC4zNjYyNzkwNjk3Njc0UTE5OTEuMjI5NjUxMTYyNzkwNiA3MTAuMzY2Mjc5MDY5NzY3NCAxOTk5LjExNDgyNTU4MTM5NSA3MDkuNTc3NzYxNjI3OTA3UTIwMDYuOTk5OTk5OTk5OTk5OCA3MDguNzg5MjQ0MTg2MDQ2NSAyMDExLjQxNTY5NzY3NDQxODQgNzA1LjYzNTE3NDQxODYwNDdRMjAxNS44MzEzOTUzNDg4MzcgNzAyLjQ4MTEwNDY1MTE2MjggMjAxNy44ODE1NDA2OTc2NzQyIDY5NS4yMjY3NDQxODYwNDY1UTIwMTkuOTMxNjg2MDQ2NTExNSA2ODcuOTcyMzgzNzIwOTMwMiAyMDIwLjU2MjQ5OTk5OTk5OTggNjc1LjUxMzgwODEzOTUzNDhRMjAyMS4xOTMzMTM5NTM0ODggNjYzLjA1NTIzMjU1ODEzOTYgMjAyMS4xOTMzMTM5NTM0ODggNjQzLjVRMjAyMS4xOTMzMTM5NTM0ODggNjIzLjk0NDc2NzQ0MTg2MDQgMjAyMC41NjI0OTk5OTk5OTk4IDYxMS40ODYxOTE4NjA0NjUyUTIwMTkuOTMxNjg2MDQ2NTExNSA1OTkuMDI3NjE2Mjc5MDY5OCAyMDE3Ljg4MTU0MDY5NzY3NDIgNTkxLjkzMDk1OTMwMjMyNTZRMjAxNS44MzEzOTUzNDg4MzcgNTg0LjgzNDMwMjMyNTU4MTMgMjAxMS40MTU2OTc2NzQ0MTg0IDU4MS41MjI1MjkwNjk3Njc0UTIwMDYuOTk5OTk5OTk5OTk5OCA1NzguMjEwNzU1ODEzOTUzNSAxOTk5LjExNDgyNTU4MTM5NSA1NzcuNDIyMjM4MzcyMDkzUTE5OTEuMjI5NjUxMTYyNzkwNiA1NzYuNjMzNzIwOTMwMjMyNiAxOTc4LjkyODc3OTA2OTc2NzIgNTc2LjYzMzcyMDkzMDIzMjZRMTk2Ni45NDMzMTM5NTM0ODggNTc2LjYzMzcyMDkzMDIzMjYgMTk1OS4wNTgxMzk1MzQ4ODM2IDU3Ny40MjIyMzgzNzIwOTNRMTk1MS4xNzI5NjUxMTYyNzg5IDU3OC4yMTA3NTU4MTM5NTM1IDE5NDYuNTk5NTYzOTUzNDg4IDU4MS41MjI1MjkwNjk3Njc0UTE5NDIuMDI2MTYyNzkwNjk3NSA1ODQuODM0MzAyMzI1NTgxMyAxOTM5Ljk3NjAxNzQ0MTg2MDIgNTkxLjkzMDk1OTMwMjMyNTZRMTkzNy45MjU4NzIwOTMwMjMxIDU5OS4wMjc2MTYyNzkwNjk4IDE5MzcuNDUyNzYxNjI3OTA3IDYxMS40ODYxOTE4NjA0NjUyUTE5MzYuOTc5NjUxMTYyNzkwNiA2MjMuOTQ0NzY3NDQxODYwNCAxOTM2Ljk3OTY1MTE2Mjc5MDYgNjQzLjVRMTkzNi45Nzk2NTExNjI3OTA2IDY2My4wNTUyMzI1NTgxMzk2IDE5MzcuNDUyNzYxNjI3OTA3IDY3NS41MTM4MDgxMzk1MzQ4UTE5MzcuOTI1ODcyMDkzMDIzMSA2ODcuOTcyMzgzNzIwOTMwMiAxOTM5Ljk3NjAxNzQ0MTg2MDIgNjk1LjIyNjc0NDE4NjA0NjVRMTk0Mi4wMjYxNjI3OTA2OTc1IDcwMi40ODExMDQ2NTExNjI4IDE5NDYuNTk5NTYzOTUzNDg4IDcwNS42MzUxNzQ0MTg2MDQ3UTE5NTEuMTcyOTY1MTE2Mjc4OSA3MDguNzg5MjQ0MTg2MDQ2NSAxOTU5LjA1ODEzOTUzNDg4MzYgNzA5LjU3Nzc2MTYyNzkwN1ExOTY2Ljk0MzMxMzk1MzQ4OCA3MTAuMzY2Mjc5MDY5NzY3NCAxOTc4LjkyODc3OTA2OTc2NzIgNzEwLjM2NjI3OTA2OTc2NzRaTTIxMjEuODE2ODYwNDY1MTE2NCA3NTIuMFY1MzUuMEgyMTgzLjMyMTIyMDkzMDIzMjRMMjI1OS42NDk3MDkzMDIzMjU0IDY1MS4wNjk3Njc0NDE4NjA0SDIyNjEuNTQyMTUxMTYyNzkwNlY1MzUuMEgyMzE4LjBWNzUyLjBIMjI2Mi40ODgzNzIwOTMwMjM0TDIxNzkuODUxNzQ0MTg2MDQ2MyA2MjMuOTQ0NzY3NDQxODYwNEgyMTc4LjI3NDcwOTMwMjMyNTRWNzUyLjBaIi8+PHBhdGggZmlsbD0iIzJGOENGRiIgZD0iTTEwMjMuOTc2NzQ0MTg2MDQ2NSA5MDYuMTA0NjUxMTYyNzkwN1ExMDE4LjAzOTI0NDE4NjA0NjUgOTA2LjEwNDY1MTE2Mjc5MDcgMTAxMS4wNjYxMzM3MjA5MzAyIDkwNS44Mjg0ODgzNzIwOTNRMTAwNC4wOTMwMjMyNTU4MTM5IDkwNS41NTIzMjU1ODEzOTU0IDk5Ny4zMjcwMzQ4ODM3MjA5IDkwNS4wNjkwNDA2OTc2NzQ0UTk5MC41NjEwNDY1MTE2MjggOTA0LjU4NTc1NTgxMzk1MzUgOTg1LjAzNzc5MDY5NzY3NDUgOTAzLjg5NTM0ODgzNzIwOTNWODg4LjcwNjM5NTM0ODgzNzJROTkwLjgzNzIwOTMwMjMyNTYgODg5LjEyMDYzOTUzNDg4MzcgOTk2LjkxMjc5MDY5NzY3NDQgODg5LjUzNDg4MzcyMDkzMDJRMTAwMi45ODgzNzIwOTMwMjMzIDg4OS45NDkxMjc5MDY5NzY3IDEwMDguNTgwNjY4NjA0NjUxMiA4OTAuMTU2MjVRMTAxNC4xNzI5NjUxMTYyNzkxIDg5MC4zNjMzNzIwOTMwMjMzIDEwMTguMDM5MjQ0MTg2MDQ2NSA4OTAuMzYzMzcyMDkzMDIzM1ExMDI1LjkwOTg4MzcyMDkzMDMgODkwLjM2MzM3MjA5MzAyMzMgMTAzMC4zMjg0ODgzNzIwOTMgODg5Ljg4MDA4NzIwOTMwMjJRMTAzNC43NDcwOTMwMjMyNTYgODg5LjM5NjgwMjMyNTU4MTMgMTAzNy4wOTQ0NzY3NDQxODYgODg4LjE1NDA2OTc2NzQ0MTlRMTAzOC44ODk1MzQ4ODM3MjEgODg3LjA0OTQxODYwNDY1MTEgMTAzOS41Nzk5NDE4NjA0NjUyIDg4NS41OTk1NjM5NTM0ODgzUTEwNDAuMjcwMzQ4ODM3MjA5NCA4ODQuMTQ5NzA5MzAyMzI1NiAxMDQwLjQ3NzQ3MDkzMDIzMjYgODgyLjE0NzUyOTA2OTc2NzRRMTA0MC42ODQ1OTMwMjMyNTU3IDg4MC4xNDUzNDg4MzcyMDkzIDEwNDAuNjg0NTkzMDIzMjU1NyA4NzcuNzk3OTY1MTE2Mjc5MVExMDQwLjY4NDU5MzAyMzI1NTcgODc0LjYyMjA5MzAyMzI1NTggMTA0MC4zMzkzODk1MzQ4ODM2IDg3Mi42MTk5MTI3OTA2OTc4UTEwMzkuOTk0MTg2MDQ2NTExNyA4NzAuNjE3NzMyNTU4MTM5NiAxMDM5LjA5NjY1Njk3Njc0NDMgODY5LjQ0NDA0MDY5NzY3NDRRMTAzOC4xOTkxMjc5MDY5NzY5IDg2OC4yNzAzNDg4MzcyMDkzIDEwMzYuMTk2OTQ3Njc0NDE4NyA4NjcuNzE4MDIzMjU1ODEzOVExMDM0LjE5NDc2NzQ0MTg2MDQgODY3LjE2NTY5NzY3NDQxODcgMTAzMC44ODA4MTM5NTM0ODgzIDg2Ni44ODk1MzQ4ODM3MjA5TDEwMDYuMTY0MjQ0MTg2MDQ2NSA4NjQuMjY1OTg4MzcyMDkzUTk5OC44NDU5MzAyMzI1NTgyIDg2My40Mzc1IDk5NC4wMTMwODEzOTUzNDg5IDg2MS42NDI0NDE4NjA0NjUyUTk4OS4xODAyMzI1NTgxMzk2IDg1OS44NDczODM3MjA5MzAyIDk4Ni42MjU3MjY3NDQxODYxIDg1Ni42MDI0NzA5MzAyMzI2UTk4NC4wNzEyMjA5MzAyMzI2IDg1My4zNTc1NTgxMzk1MzQ4IDk4My4wMzU2MTA0NjUxMTYzIDg0OC40NTU2Njg2MDQ2NTExUTk4Mi4wIDg0My41NTM3NzkwNjk3Njc0IDk4Mi4wIDgzNi43ODc3OTA2OTc2NzQ0UTk4Mi4wIDgyNy4xMjIwOTMwMjMyNTU4IDk4NC44OTk3MDkzMDIzMjU2IDgyMS41Mjk3OTY1MTE2Mjc5UTk4Ny43OTk0MTg2MDQ2NTEyIDgxNS45Mzc1IDk5My4wNDY1MTE2Mjc5MDcgODEzLjI0NDkxMjc5MDY5NzhROTk4LjI5MzYwNDY1MTE2MjggODEwLjU1MjMyNTU4MTM5NTQgMTAwNS40MDQ3OTY1MTE2Mjc5IDgwOS43MjM4MzcyMDkzMDI0UTEwMTIuNTE1OTg4MzcyMDkzIDgwOC44OTUzNDg4MzcyMDkzIDEwMjAuODAwODcyMDkzMDIzMyA4MDguODk1MzQ4ODM3MjA5M1ExMDI2Ljg3NjQ1MzQ4ODM3MjEgODA4Ljg5NTM0ODgzNzIwOTMgMTAzMy4yOTcyMzgzNzIwOTMgODA5LjI0MDU1MjMyNTU4MTNRMTAzOS43MTgwMjMyNTU4MTQgODA5LjU4NTc1NTgxMzk1MzUgMTA0NS41MTc0NDE4NjA0NjUyIDgxMC4yMDcxMjIwOTMwMjMzUTEwNTEuMzE2ODYwNDY1MTE2NCA4MTAuODI4NDg4MzcyMDkzIDEwNTUuMTgzMTM5NTM0ODgzOCA4MTEuNTE4ODk1MzQ4ODM3MlY4MjYuNDMxNjg2MDQ2NTExN1ExMDUxLjE3ODc3OTA2OTc2NzQgODI1Ljg3OTM2MDQ2NTExNjMgMTA0NS44NjI2NDUzNDg4MzczIDgyNS40NjUxMTYyNzkwNjk4UTEwNDAuNTQ2NTExNjI3OTA3IDgyNS4wNTA4NzIwOTMwMjMzIDEwMzQuODE2MTMzNzIwOTMwMyA4MjQuODQzNzVRMTAyOS4wODU3NTU4MTM5NTM1IDgyNC42MzY2Mjc5MDY5NzY3IDEwMjMuOTc2NzQ0MTg2MDQ2NSA4MjQuNjM2NjI3OTA2OTc2N1ExMDE2LjkzNDU5MzAyMzI1NTggODI0LjYzNjYyNzkwNjk3NjcgMTAxMi41ODUwMjkwNjk3Njc0IDgyNS4wNTA4NzIwOTMwMjMzUTEwMDguMjM1NDY1MTE2Mjc5MSA4MjUuNDY1MTE2Mjc5MDY5OCAxMDA1Ljc1IDgyNi43MDc4NDg4MzcyMDkzUTEwMDIuODUwMjkwNjk3Njc0NSA4MjcuOTUwNTgxMzk1MzQ4OSAxMDAyLjM2NzAwNTgxMzk1MzUgODMwLjI5Nzk2NTExNjI3OTFRMTAwMS44ODM3MjA5MzAyMzI2IDgzMi42NDUzNDg4MzcyMDkzIDEwMDEuODgzNzIwOTMwMjMyNiA4MzUuOTU5MzAyMzI1NTgxM1ExMDAxLjg4MzcyMDkzMDIzMjYgODQwLjEwMTc0NDE4NjA0NjUgMTAwMi40MzYwNDY1MTE2Mjc5IDg0Mi4yNDIwMDU4MTM5NTM1UTEwMDIuOTg4MzcyMDkzMDIzMyA4NDQuMzgyMjY3NDQxODYwNCAxMDA1LjMzNTc1NTgxMzk1MzUgODQ1LjI3OTc5NjUxMTYyNzlRMTAwNy42ODMxMzk1MzQ4ODM3IDg0Ni4xNzczMjU1ODEzOTU0IDEwMTIuOTMwMjMyNTU4MTM5NiA4NDYuNzI5NjUxMTYyNzkwN0wxMDM3LjkyMjk2NTExNjI3OSA4NDkuMzUzMTk3Njc0NDE4N1ExMDQyLjM0MTU2OTc2NzQ0MTggODQ5Ljc2NzQ0MTg2MDQ2NTIgMTA0Ni4wNjk3Njc0NDE4NjA0IDg1MC43MzQwMTE2Mjc5MDdRMTA0OS43OTc5NjUxMTYyNzkgODUxLjcwMDU4MTM5NTM0ODkgMTA1Mi42OTc2NzQ0MTg2MDQ3IDg1My42MzM3MjA5MzAyMzI2UTEwNTUuNTk3MzgzNzIwOTMwMyA4NTUuNTY2ODYwNDY1MTE2MyAxMDU3LjM5MjQ0MTg2MDQ2NTIgODU5LjQzMzEzOTUzNDg4MzdRMTA1OC40OTcwOTMwMjMyNTU3IDg2MS4zNjYyNzkwNjk3Njc0IDEwNTkuMTg3NSA4NjMuOTg5ODI1NTgxMzk1M1ExMDU5Ljg3NzkwNjk3Njc0NDMgODY2LjYxMzM3MjA5MzAyMzMgMTA2MC4yMjMxMTA0NjUxMTY0IDg2OS43ODkyNDQxODYwNDY1UTEwNjAuNTY4MzEzOTUzNDg4MyA4NzIuOTY1MTE2Mjc5MDY5OCAxMDYwLjU2ODMxMzk1MzQ4ODMgODc2Ljk2OTQ3Njc0NDE4NjFRMTA2MC41NjgzMTM5NTM0ODgzIDg4NS4yNTQzNjA0NjUxMTYzIDEwNTguNzA0MjE1MTE2Mjc5IDg5MC43MDg1NzU1ODEzOTUzUTEwNTYuODQwMTE2Mjc5MDcgODk2LjE2Mjc5MDY5NzY3NDQgMTA1My41MjYxNjI3OTA2OTc4IDg5OS4yNjk2MjIwOTMwMjMzUTEwNTAuMjEyMjA5MzAyMzI1NiA5MDIuMzc2NDUzNDg4MzcyMSAxMDQ1LjU4NjQ4MjU1ODEzOTYgOTAzLjg5NTM0ODgzNzIwOTNRMTA0MC45NjA3NTU4MTM5NTM1IDkwNS40MTQyNDQxODYwNDY1IDEwMzUuNTA2NTQwNjk3Njc0NCA5MDUuNzU5NDQ3Njc0NDE4N1ExMDMwLjA1MjMyNTU4MTM5NTMgOTA2LjEwNDY1MTE2Mjc5MDcgMTAyMy45NzY3NDQxODYwNDY1IDkwNi4xMDQ2NTExNjI3OTA3Wk0xMTM3Ljc3NTg3MjA5MzAyMzMgOTA1LjBWODI2LjI5MzYwNDY1MTE2MjhIMTEwNi4xNTUyMzI1NTgxMzk3VjgxMC4wSDExODkuMDA0MDY5NzY3NDQyVjgyNi4yOTM2MDQ2NTExNjI4SDExNTcuMzgzNDMwMjMyNTU4M1Y5MDUuMFpNMTIzOS4wMDk1OTMwMjMyNTU4IDkwNS4wVjgxMC4wSDEzMTEuMzY0MjQ0MTg2MDQ2NlY4MjUuNzQxMjc5MDY5NzY3NEgxMjU4Ljc1NTIzMjU1ODEzOTZWODQ5LjM1MzE5NzY3NDQxODdIMTMwMy45MDc4NDg4MzcyMDkzVjg2NC45NTYzOTUzNDg4MzcySDEyNTguNzU1MjMyNTU4MTM5NlY4ODkuMjU4NzIwOTMwMjMyNkgxMzExLjM2NDI0NDE4NjA0NjZWOTA1LjBaTTEzNjYuMzQwNjk3Njc0NDE4NiA5MDUuMFY4MTAuMEgxNDM4LjY5NTM0ODgzNzIwOTRWODI1Ljc0MTI3OTA2OTc2NzRIMTM4Ni4wODYzMzcyMDkzMDI0Vjg0OS4zNTMxOTc2NzQ0MTg3SDE0MzEuMjM4OTUzNDg4MzcyVjg2NC45NTYzOTUzNDg4MzcySDEzODYuMDg2MzM3MjA5MzAyNFY4ODkuMjU4NzIwOTMwMjMyNkgxNDM4LjY5NTM0ODgzNzIwOTRWOTA1LjBaTTE0OTMuNjcxODAyMzI1NTgxNCA5MDUuMFY4MTAuMEgxNTEzLjQxNzQ0MTg2MDQ2NTNWODg4LjcwNjM5NTM0ODgzNzJIMTU1OS42NzQ3MDkzMDIzMjU3VjkwNS4wWk0xNzIzLjc1NTUyMzI1NTgxNCA5MDYuMTA0NjUxMTYyNzkwN1ExNzEyLjI5NDc2NzQ0MTg2MDYgOTA2LjEwNDY1MTE2Mjc5MDcgMTcwNC4yMTcwMDU4MTM5NTM2IDkwNC43MjM4MzcyMDkzMDIyUTE2OTYuMTM5MjQ0MTg2MDQ2NyA5MDMuMzQzMDIzMjU1ODEzOSAxNjkwLjgyMzExMDQ2NTExNjMgOTAwLjA5ODExMDQ2NTExNjNRMTY4NS41MDY5NzY3NDQxODYyIDg5Ni44NTMxOTc2NzQ0MTg3IDE2ODIuNjA3MjY3NDQxODYwNiA4OTEuMzI5OTQxODYwNDY1MlExNjc5LjcwNzU1ODEzOTUzNSA4ODUuODA2Njg2MDQ2NTExNyAxNjc4LjUzMzg2NjI3OTA2OTggODc3LjQ1Mjc2MTYyNzkwN1ExNjc3LjM2MDE3NDQxODYwNDYgODY5LjA5ODgzNzIwOTMwMjQgMTY3Ny4zNjAxNzQ0MTg2MDQ2IDg1Ny41UTE2NzcuMzYwMTc0NDE4NjA0NiA4NDUuOTAxMTYyNzkwNjk3NiAxNjc4LjUzMzg2NjI3OTA2OTggODM3LjU0NzIzODM3MjA5M1ExNjc5LjcwNzU1ODEzOTUzNSA4MjkuMTkzMzEzOTUzNDg4MyAxNjgyLjY3NjMwODEzOTUzNSA4MjMuNjcwMDU4MTM5NTM0OFExNjg1LjY0NTA1ODEzOTUzNSA4MTguMTQ2ODAyMzI1NTgxMyAxNjkwLjg5MjE1MTE2Mjc5MSA4MTQuOTAxODg5NTM0ODgzN1ExNjk2LjEzOTI0NDE4NjA0NjcgODExLjY1Njk3Njc0NDE4NjEgMTcwNC4wNzg5MjQ0MTg2MDQ5IDgxMC4yNzYxNjI3OTA2OTc4UTE3MTIuMDE4NjA0NjUxMTYyOCA4MDguODk1MzQ4ODM3MjA5MyAxNzIzLjM0MTI3OTA2OTc2NzYgODA4Ljg5NTM0ODgzNzIwOTNRMTcyOC41ODgzNzIwOTMwMjMzIDgwOC44OTUzNDg4MzcyMDkzIDE3MzQuODAyMDM0ODgzNzIxIDgwOS4zMDk1OTMwMjMyNTU4UTE3NDEuMDE1Njk3Njc0NDE4OCA4MDkuNzIzODM3MjA5MzAyNCAxNzQ3LjIyOTM2MDQ2NTExNjMgODEwLjQxNDI0NDE4NjA0NjVRMTc1My40NDMwMjMyNTU4MTQgODExLjEwNDY1MTE2Mjc5MDcgMTc1OC41NTIwMzQ4ODM3MjEgODExLjkzMzEzOTUzNDg4MzdWODI2LjcwNzg0ODgzNzIwOTNRMTc1My4xNjY4NjA0NjUxMTYzIDgyNi4wMTc0NDE4NjA0NjUyIDE3NDguMDU3ODQ4ODM3MjA5MyA4MjUuNjAzMTk3Njc0NDE4N1ExNzQyLjk0ODgzNzIwOTMwMjQgODI1LjE4ODk1MzQ4ODM3MjEgMTczOC43MzczNTQ2NTExNjI4IDgyNC45MTI3OTA2OTc2NzQ0UTE3MzQuNTI1ODcyMDkzMDIzMyA4MjQuNjM2NjI3OTA2OTc2NyAxNzMxLjc2NDI0NDE4NjA0NjcgODI0LjYzNjYyNzkwNjk3NjdRMTcyMi43ODg5NTM0ODgzNzIzIDgyNC42MzY2Mjc5MDY5NzY3IDE3MTYuNTc1MjkwNjk3Njc0NSA4MjQuOTgxODMxMzk1MzQ4OFExNzEwLjM2MTYyNzkwNjk3NjggODI1LjMyNzAzNDg4MzcyMDkgMTcwNi41NjQzODk1MzQ4ODM3IDgyNi44NDU5MzAyMzI1NTgyUTE3MDIuNzY3MTUxMTYyNzkwNyA4MjguMzY0ODI1NTgxMzk1NCAxNzAwLjYyNjg4OTUzNDg4MzcgODMxLjg4NTkwMTE2Mjc5MDhRMTY5OC40ODY2Mjc5MDY5NzY4IDgzNS40MDY5NzY3NDQxODYxIDE2OTcuNzI3MTgwMjMyNTU4IDg0MS42MjA2Mzk1MzQ4ODM3UTE2OTYuOTY3NzMyNTU4MTM5NyA4NDcuODM0MzAyMzI1NTgxMyAxNjk2Ljk2NzczMjU1ODEzOTcgODU3LjVRMTY5Ni45Njc3MzI1NTgxMzk3IDg2Ni4xOTkxMjc5MDY5NzY3IDE2OTcuNTIwMDU4MTM5NTM1IDg3Mi4wNjc1ODcyMDkzMDIyUTE2OTguMDcyMzgzNzIwOTMwMiA4NzcuOTM2MDQ2NTExNjI3OSAxNjk5LjcyOTM2MDQ2NTExNjMgODgxLjY2NDI0NDE4NjA0NjVRMTcwMS4zODYzMzcyMDkzMDI0IDg4NS4zOTI0NDE4NjA0NjUyIDE3MDQuNDI0MTI3OTA2OTc2OCA4ODcuMzk0NjIyMDkzMDIzM1ExNzA3LjQ2MTkxODYwNDY1MTEgODg5LjM5NjgwMjMyNTU4MTMgMTcxMi4zNjM4MDgxMzk1MzUgODkwLjA4NzIwOTMwMjMyNTZRMTcxNy4yNjU2OTc2NzQ0MTg4IDg5MC43Nzc2MTYyNzkwNjk4IDE3MjQuNTg0MDExNjI3OTA3IDg5MC43Nzc2MTYyNzkwNjk4UTE3MjcuMjA3NTU4MTM5NTM1IDg5MC43Nzc2MTYyNzkwNjk4IDE3MzAuMjQ1MzQ4ODM3MjA5MyA4OTAuNzA4NTc1NTgxMzk1M1ExNzMzLjI4MzEzOTUzNDg4MzcgODkwLjYzOTUzNDg4MzcyMDkgMTczNi4wNDQ3Njc0NDE4NjA2IDg5MC41MDE0NTM0ODgzNzIxUTE3MzguODA2Mzk1MzQ4ODM3MiA4OTAuMzYzMzcyMDkzMDIzMyAxNzQwLjQ2MzM3MjA5MzAyMzMgODkwLjIyNTI5MDY5NzY3NDRWODY2LjQ3NTI5MDY5NzY3NDRIMTcyMC45OTM4OTUzNDg4MzcyVjg1MS40MjQ0MTg2MDQ2NTExSDE3NTguOTY2Mjc5MDY5NzY3NlY5MDMuMDY2ODYwNDY1MTE2M1ExNzUzLjU4MTEwNDY1MTE2MjggOTAzLjg5NTM0ODgzNzIwOTMgMTc0Ny4yMjkzNjA0NjUxMTYzIDkwNC41ODU3NTU4MTM5NTM1UTE3NDAuODc3NjE2Mjc5MDY5OCA5MDUuMjc2MTYyNzkwNjk3NiAxNzM0LjczMjk5NDE4NjA0NjcgOTA1LjY5MDQwNjk3Njc0NDJRMTcyOC41ODgzNzIwOTMwMjMzIDkwNi4xMDQ2NTExNjI3OTA3IDE3MjMuNzU1NTIzMjU1ODE0IDkwNi4xMDQ2NTExNjI3OTA3Wk0xODE3LjI1NjY4NjA0NjUxMTcgOTA1LjBWODEwLjBIMTg2Ny4xMDQwNjk3Njc0NDJRMTg3Ny4wNDU5MzAyMzI1NTgyIDgxMC4wIDE4ODMuMjU5NTkzMDIzMjU2IDgxMi4wNzEyMjA5MzAyMzI2UTE4ODkuNDczMjU1ODEzOTUzNSA4MTQuMTQyNDQxODYwNDY1MiAxODkyLjcxODE2ODYwNDY1MTMgODE4LjAwODcyMDkzMDIzMjZRMTg5NS45NjMwODEzOTUzNDkgODIxLjg3NSAxODk3LjIwNTgxMzk1MzQ4ODYgODI3LjM5ODI1NTgxMzk1MzVRMTg5OC40NDg1NDY1MTE2MjgxIDgzMi45MjE1MTE2Mjc5MDcgMTg5OC40NDg1NDY1MTE2MjgxIDgzOS42ODc1UTE4OTguNDQ4NTQ2NTExNjI4MSA4NDUuNDg2OTE4NjA0NjUxMSAxODk3LjM0Mzg5NTM0ODgzNzMgODUwLjk0MTEzMzcyMDkzMDJRMTg5Ni4yMzkyNDQxODYwNDY2IDg1Ni4zOTUzNDg4MzcyMDkzIDE4OTMuMDYzMzcyMDkzMDIzNCA4NjAuNjc1ODcyMDkzMDIzM1ExODg5Ljg4NzUwMDAwMDAwMDMgODY0Ljk1NjM5NTM0ODgzNzIgMTg4My42NzM4MzcyMDkzMDI1IDg2Ny40NDE4NjA0NjUxMTYzTDE5MDAuMTA1NTIzMjU1ODE0MiA5MDUuMEgxODc5LjM5MzMxMzk1MzQ4ODZMMTg2Mi42ODU0NjUxMTYyNzkxIDg2NS4yMzI1NTgxMzk1MzQ4TDE4NzAuMjc5OTQxODYwNDY1MiA4NjguMTMyMjY3NDQxODYwNFExODY4LjM0NjgwMjMyNTU4MTYgODY5LjY1MTE2Mjc5MDY5NzYgMTg2Ni40MTM2NjI3OTA2OTc4IDg2OS45MjczMjU1ODEzOTUzUTE4NjQuNDgwNTIzMjU1ODE0MiA4NzAuMjAzNDg4MzcyMDkzIDE4NjIuNTQ3MzgzNzIwOTMwNCA4NzAuMjAzNDg4MzcyMDkzSDE4MzcuMDAyMzI1NTgxMzk1NlY5MDUuMFpNMTgzNy4wMDIzMjU1ODEzOTU2IDg1NC43MzgzNzIwOTMwMjMzSDE4NTkuMDk1MzQ4ODM3MjA5NVExODY1Ljk5OTQxODYwNDY1MTMgODU0LjczODM3MjA5MzAyMzMgMTg2OS45MzQ3MzgzNzIwOTMzIDg1NC4wNDc5NjUxMTYyNzkxUTE4NzMuODcwMDU4MTM5NTM1IDg1My4zNTc1NTgxMzk1MzQ4IDE4NzUuODAzMTk3Njc0NDE4NyA4NTEuNzAwNTgxMzk1MzQ4OFExODc3LjczNjMzNzIwOTMwMjUgODUwLjA0MzYwNDY1MTE2MjggMTg3OC4yODg2NjI3OTA2OTc4IDg0Ny4xNDM4OTUzNDg4MzczUTE4NzguODQwOTg4MzcyMDkzIDg0NC4yNDQxODYwNDY1MTE3IDE4NzguODQwOTg4MzcyMDkzIDgzOS44MjU1ODEzOTUzNDg5UTE4NzguODQwOTg4MzcyMDkzIDgzNS41NDUwNTgxMzk1MzQ4IDE4NzguMzU3NzAzNDg4MzcyMiA4MzIuNzgzNDMwMjMyNTU4MVExODc3Ljg3NDQxODYwNDY1MTMgODMwLjAyMTgwMjMyNTU4MTMgMTg3NS45NDEyNzkwNjk3Njc1IDgyOC40MzM4NjYyNzkwNjk4UTE4NzQuMDA4MTM5NTM0ODgzOSA4MjYuODQ1OTMwMjMyNTU4MiAxODcwLjE0MTg2MDQ2NTExNjUgODI2LjIyNDU2Mzk1MzQ4ODRRMTg2Ni4yNzU1ODEzOTUzNDkgODI1LjYwMzE5NzY3NDQxODcgMTg1OS41MDk1OTMwMjMyNTYgODI1LjYwMzE5NzY3NDQxODdIMTgzNy4wMDIzMjU1ODEzOTU2Wk0xOTk2LjIzMDIzMjU1ODEzOTcgOTA2LjEwNDY1MTE2Mjc5MDdRMTk4My4zODg2NjI3OTA2OTggOTA2LjEwNDY1MTE2Mjc5MDcgMTk3NS4wMzQ3MzgzNzIwOTMyIDkwNC43MjM4MzcyMDkzMDIyUTE5NjYuNjgwODEzOTUzNDg4NyA5MDMuMzQzMDIzMjU1ODEzOSAxOTYxLjg0Nzk2NTExNjI3OTMgOTAwLjE2NzE1MTE2Mjc5MDdRMTk1Ny4wMTUxMTYyNzkwNyA4OTYuOTkxMjc5MDY5NzY3NCAxOTU0LjgwNTgxMzk1MzQ4ODcgODkxLjQ2ODAyMzI1NTgxMzlRMTk1Mi41OTY1MTE2Mjc5MDcxIDg4NS45NDQ3Njc0NDE4NjA0IDE5NTEuOTc1MTQ1MzQ4ODM3NSA4NzcuNTIxODAyMzI1NTgxM1ExOTUxLjM1Mzc3OTA2OTc2NzYgODY5LjA5ODgzNzIwOTMwMjQgMTk1MS4zNTM3NzkwNjk3Njc2IDg1Ny41UTE5NTEuMzUzNzc5MDY5NzY3NiA4NDUuOTAxMTYyNzkwNjk3NiAxOTUxLjk3NTE0NTM0ODgzNzUgODM3LjQ3ODE5NzY3NDQxODdRMTk1Mi41OTY1MTE2Mjc5MDcxIDgyOS4wNTUyMzI1NTgxMzk2IDE5NTQuODA1ODEzOTUzNDg4NyA4MjMuNTMxOTc2NzQ0MTg2MVExOTU3LjAxNTExNjI3OTA3IDgxOC4wMDg3MjA5MzAyMzI2IDE5NjEuODQ3OTY1MTE2Mjc5MyA4MTQuODMyODQ4ODM3MjA5M1ExOTY2LjY4MDgxMzk1MzQ4ODcgODExLjY1Njk3Njc0NDE4NjEgMTk3NS4wMzQ3MzgzNzIwOTMyIDgxMC4yNzYxNjI3OTA2OTc4UTE5ODMuMzg4NjYyNzkwNjk4IDgwOC44OTUzNDg4MzcyMDkzIDE5OTYuMjMwMjMyNTU4MTM5NyA4MDguODk1MzQ4ODM3MjA5M1EyMDA5LjA3MTgwMjMyNTU4MTggODA4Ljg5NTM0ODgzNzIwOTMgMjAxNy40MjU3MjY3NDQxODYyIDgxMC4yNzYxNjI3OTA2OTc4UTIwMjUuNzc5NjUxMTYyNzkxIDgxMS42NTY5NzY3NDQxODYxIDIwMzAuNTQzNDU5MzAyMzI1OCA4MTQuODMyODQ4ODM3MjA5M1EyMDM1LjMwNzI2NzQ0MTg2MDYgODE4LjAwODcyMDkzMDIzMjYgMjAzNy41ODU2MTA0NjUxMTY2IDgyMy41MzE5NzY3NDQxODYxUTIwMzkuODYzOTUzNDg4MzcyMyA4MjkuMDU1MjMyNTU4MTM5NiAyMDQwLjQxNjI3OTA2OTc2NzggODM3LjQ3ODE5NzY3NDQxODdRMjA0MC45Njg2MDQ2NTExNjMgODQ1LjkwMTE2Mjc5MDY5NzYgMjA0MC45Njg2MDQ2NTExNjMgODU3LjVRMjA0MC45Njg2MDQ2NTExNjMgODY5LjA5ODgzNzIwOTMwMjQgMjA0MC40MTYyNzkwNjk3Njc4IDg3Ny41MjE4MDIzMjU1ODEzUTIwMzkuODYzOTUzNDg4MzcyMyA4ODUuOTQ0NzY3NDQxODYwNCAyMDM3LjU4NTYxMDQ2NTExNjYgODkxLjQ2ODAyMzI1NTgxMzlRMjAzNS4zMDcyNjc0NDE4NjA2IDg5Ni45OTEyNzkwNjk3Njc0IDIwMzAuNTQzNDU5MzAyMzI1OCA5MDAuMTY3MTUxMTYyNzkwN1EyMDI1Ljc3OTY1MTE2Mjc5MSA5MDMuMzQzMDIzMjU1ODEzOSAyMDE3LjQyNTcyNjc0NDE4NjIgOTA0LjcyMzgzNzIwOTMwMjJRMjAwOS4wNzE4MDIzMjU1ODE4IDkwNi4xMDQ2NTExNjI3OTA3IDE5OTYuMjMwMjMyNTU4MTM5NyA5MDYuMTA0NjUxMTYyNzkwN1pNMTk5Ni4yMzAyMzI1NTgxMzk3IDg5MC4zNjMzNzIwOTMwMjMzUTIwMDMuNTQ4NTQ2NTExNjI4IDg5MC4zNjMzNzIwOTMwMjMzIDIwMDguMTc0MjczMjU1ODE0MSA4ODkuOTQ5MTI3OTA2OTc2N1EyMDEyLjgwMDAwMDAwMDAwMDIgODg5LjUzNDg4MzcyMDkzMDIgMjAxNS40MjM1NDY1MTE2MjggODg3Ljk0Njk0NzY3NDQxODdRMjAxOC4wNDcwOTMwMjMyNTYxIDg4Ni4zNTkwMTE2Mjc5MDcgMjAxOS4zNTg4NjYyNzkwNyA4ODIuODM3OTM2MDQ2NTExN1EyMDIwLjY3MDYzOTUzNDg4NCA4NzkuMzE2ODYwNDY1MTE2MyAyMDIwLjk0NjgwMjMyNTU4MTggODczLjE3MjIzODM3MjA5M1EyMDIxLjIyMjk2NTExNjI3OTMgODY3LjAyNzYxNjI3OTA2OTggMjAyMS4yMjI5NjUxMTYyNzkzIDg1Ny41UTIwMjEuMjIyOTY1MTE2Mjc5MyA4NDcuOTcyMzgzNzIwOTMwMiAyMDIwLjk0NjgwMjMyNTU4MTggODQxLjg5NjgwMjMyNTU4MTNRMjAyMC42NzA2Mzk1MzQ4ODQgODM1LjgyMTIyMDkzMDIzMjYgMjAxOS4zNTg4NjYyNzkwNyA4MzIuMjMxMTA0NjUxMTYyOFEyMDE4LjA0NzA5MzAyMzI1NjEgODI4LjY0MDk4ODM3MjA5MyAyMDE1LjQyMzU0NjUxMTYyOCA4MjcuMDUzMDUyMzI1NTgxM1EyMDEyLjgwMDAwMDAwMDAwMDIgODI1LjQ2NTExNjI3OTA2OTggMjAwOC4xNzQyNzMyNTU4MTQxIDgyNS4wNTA4NzIwOTMwMjMzUTIwMDMuNTQ4NTQ2NTExNjI4IDgyNC42MzY2Mjc5MDY5NzY3IDE5OTYuMjMwMjMyNTU4MTM5NyA4MjQuNjM2NjI3OTA2OTc2N1ExOTg5LjA1MDAwMDAwMDAwMDIgODI0LjYzNjYyNzkwNjk3NjcgMTk4NC4zNTUyMzI1NTgxMzk3IDgyNS4wNTA4NzIwOTMwMjMzUTE5NzkuNjYwNDY1MTE2Mjc5MyA4MjUuNDY1MTE2Mjc5MDY5OCAxOTc2Ljk2Nzg3NzkwNjk3NjggODI3LjA1MzA1MjMyNTU4MTNRMTk3NC4yNzUyOTA2OTc2NzQ2IDgyOC42NDA5ODgzNzIwOTMgMTk3My4wMzI1NTgxMzk1MzUgODMyLjIzMTEwNDY1MTE2MjhRMTk3MS43ODk4MjU1ODEzOTU3IDgzNS44MjEyMjA5MzAyMzI2IDE5NzEuNDQ0NjIyMDkzMDIzNiA4NDEuODk2ODAyMzI1NTgxM1ExOTcxLjA5OTQxODYwNDY1MTQgODQ3Ljk3MjM4MzcyMDkzMDIgMTk3MS4wOTk0MTg2MDQ2NTE0IDg1Ny41UTE5NzEuMDk5NDE4NjA0NjUxNCA4NjcuMDI3NjE2Mjc5MDY5OCAxOTcxLjQ0NDYyMjA5MzAyMzYgODczLjE3MjIzODM3MjA5M1ExOTcxLjc4OTgyNTU4MTM5NTcgODc5LjMxNjg2MDQ2NTExNjMgMTk3My4wMzI1NTgxMzk1MzUgODgyLjgzNzkzNjA0NjUxMTdRMTk3NC4yNzUyOTA2OTc2NzQ2IDg4Ni4zNTkwMTE2Mjc5MDcgMTk3Ni45Njc4Nzc5MDY5NzY4IDg4Ny45NDY5NDc2NzQ0MTg3UTE5NzkuNjYwNDY1MTE2Mjc5MyA4ODkuNTM0ODgzNzIwOTMwMiAxOTg0LjM1NTIzMjU1ODEzOTcgODg5Ljk0OTEyNzkwNjk3NjdRMTk4OS4wNTAwMDAwMDAwMDAyIDg5MC4zNjMzNzIwOTMwMjMzIDE5OTYuMjMwMjMyNTU4MTM5NyA4OTAuMzYzMzcyMDkzMDIzM1pNMjEzNy45MjE4MDIzMjU1ODE3IDkwNi4xMDQ2NTExNjI3OTA3UTIxMjYuODc1MjkwNjk3Njc0NyA5MDYuMTA0NjUxMTYyNzkwNyAyMTE5LjM0OTg1NDY1MTE2MyA5MDQuOTMwOTU5MzAyMzI1NlEyMTExLjgyNDQxODYwNDY1MTMgOTAzLjc1NzI2NzQ0MTg2MDQgMjEwNy4xOTg2OTE4NjA0NjUzIDkwMC45MjY1OTg4MzcyMDkyUTIxMDIuNTcyOTY1MTE2Mjc5IDg5OC4wOTU5MzAyMzI1NTgxIDIxMDAuMTU2NTQwNjk3Njc0MiA4OTMuMDU1OTU5MzAyMzI1NlEyMDk3Ljc0MDExNjI3OTA2OTggODg4LjAxNTk4ODM3MjA5MyAyMDk2LjkxMTYyNzkwNjk3NjcgODgwLjQ5MDU1MjMyNTU4MTNRMjA5Ni4wODMxMzk1MzQ4ODM3IDg3Mi45NjUxMTYyNzkwNjk4IDIwOTYuMDgzMTM5NTM0ODgzNyA4NjIuMTk0NzY3NDQxODYwNFY4MTAuMEgyMTE1LjgyODc3OTA2OTc2NzdWODY2Ljc1MTQ1MzQ4ODM3MjFRMjExNS44Mjg3NzkwNjk3Njc3IDg3NC4zNDU5MzAyMzI1NTgxIDIxMTYuMzgxMTA0NjUxMTYzIDg3OC45NzE2NTY5NzY3NDQyUTIxMTYuOTMzNDMwMjMyNTU4MyA4ODMuNTk3MzgzNzIwOTMwMiAyMTE4LjkzNTYxMDQ2NTExNjUgODg2LjAxMzgwODEzOTUzNDhRMjEyMC45Mzc3OTA2OTc2NzQ3IDg4OC40MzAyMzI1NTgxMzk2IDIxMjUuNDk0NDc2NzQ0MTg2IDg4OS4zMjc3NjE2Mjc5MDdRMjEzMC4wNTExNjI3OTA2OTc2IDg5MC4yMjUyOTA2OTc2NzQ0IDIxMzcuNzgzNzIwOTMwMjMyNCA4OTAuMjI1MjkwNjk3Njc0NFEyMTQ1Ljc5MjQ0MTg2MDQ2NTMgODkwLjIyNTI5MDY5NzY3NDQgMjE1MC4yMTEwNDY1MTE2MjggODg5LjMyNzc2MTYyNzkwN1EyMTU0LjYyOTY1MTE2Mjc5MDcgODg4LjQzMDIzMjU1ODEzOTYgMjE1Ni42MzE4MzEzOTUzNDkgODg2LjAxMzgwODEzOTUzNDhRMjE1OC42MzQwMTE2Mjc5MDcgODgzLjU5NzM4MzcyMDkzMDIgMjE1OS4xODYzMzcyMDkzMDIgODc4Ljk3MTY1Njk3Njc0NDJRMjE1OS43Mzg2NjI3OTA2OTc2IDg3NC4zNDU5MzAyMzI1NTgxIDIxNTkuNzM4NjYyNzkwNjk3NiA4NjYuNzUxNDUzNDg4MzcyMVY4MTAuMEgyMTc5LjM0NjIyMDkzMDIzMjRWODYyLjE5NDc2NzQ0MTg2MDRRMjE3OS4zNDYyMjA5MzAyMzI0IDg3Mi45NjUxMTYyNzkwNjk4IDIxNzguNTg2NzczMjU1ODE0IDg4MC40OTA1NTIzMjU1ODEzUTIxNzcuODI3MzI1NTgxMzk1NiA4ODguMDE1OTg4MzcyMDkzIDIxNzUuNDc5OTQxODYwNDY1MyA4OTMuMDU1OTU5MzAyMzI1NlEyMTczLjEzMjU1ODEzOTUzNSA4OTguMDk1OTMwMjMyNTU4MSAyMTY4LjU3NTg3MjA5MzAyMzUgOTAwLjkyNjU5ODgzNzIwOTJRMjE2NC4wMTkxODYwNDY1MTE1IDkwMy43NTcyNjc0NDE4NjA0IDIxNTYuNTYyNzkwNjk3Njc0MiA5MDQuOTMwOTU5MzAyMzI1NlEyMTQ5LjEwNjM5NTM0ODgzNzQgOTA2LjEwNDY1MTE2Mjc5MDcgMjEzNy45MjE4MDIzMjU1ODE3IDkwNi4xMDQ2NTExNjI3OTA3Wk0yMjM4LjA1MDg3MjA5MzAyMzQgOTA1LjBWODEwLjBIMjI4Ni42NTU1MjMyNTU4MTRRMjI5Ni40NTkzMDIzMjU1ODEgODEwLjAgMjMwMi42NzI5NjUxMTYyNzg2IDgxMi4yMDkzMDIzMjU1ODEzUTIzMDguODg2NjI3OTA2OTc2NiA4MTQuNDE4NjA0NjUxMTYyOCAyMzEyLjIwMDU4MTM5NTM0ODggODE4LjQ5MjAwNTgxMzk1MzVRMjMxNS41MTQ1MzQ4ODM3MjEgODIyLjU2NTQwNjk3Njc0NDIgMjMxNi43NTcyNjc0NDE4NjA3IDgyOC4zNjQ4MjU1ODEzOTUzUTIzMTguMCA4MzQuMTY0MjQ0MTg2MDQ2NSAyMzE4LjAgODQxLjM0NDQ3Njc0NDE4NjFRMjMxOC4wIDg0Ny44MzQzMDIzMjU1ODEzIDIzMTYuODI2MzA4MTM5NTM1IDg1My41NjQ2ODAyMzI1NTgxUTIzMTUuNjUyNjE2Mjc5MDY5NyA4NTkuMjk1MDU4MTM5NTM0OCAyMzEyLjMzODY2Mjc5MDY5NzUgODYzLjUwNjU0MDY5NzY3NDRRMjMwOS4wMjQ3MDkzMDIzMjU0IDg2Ny43MTgwMjMyNTU4MTM5IDIzMDIuNzQyMDA1ODEzOTUzMyA4NzAuMDY1NDA2OTc2NzQ0MlEyMjk2LjQ1OTMwMjMyNTU4MSA4NzIuNDEyNzkwNjk3Njc0NCAyMjg2LjI0MTI3OTA2OTc2NyA4NzIuNDEyNzkwNjk3Njc0NEgyMjU3Ljc5NjUxMTYyNzkwN1Y5MDUuMFpNMjI1Ny43OTY1MTE2Mjc5MDcgODU2LjgwOTU5MzAyMzI1NThIMjI3OC42NDY4MDIzMjU1ODFRMjI4NS41NTA4NzIwOTMwMjM0IDg1Ni44MDk1OTMwMjMyNTU4IDIyODkuNDg2MTkxODYwNDY1IDg1Ni4xMTkxODYwNDY1MTE3UTIyOTMuNDIxNTExNjI3OTA3IDg1NS40Mjg3NzkwNjk3Njc0IDIyOTUuMzU0NjUxMTYyNzkwNiA4NTMuNzAyNzYxNjI3OTA3UTIyOTcuMjg3NzkwNjk3Njc0IDg1MS45NzY3NDQxODYwNDY1IDIyOTcuODQwMTE2Mjc5MDY5NyA4NDguOTM4OTUzNDg4MzcyMVEyMjk4LjM5MjQ0MTg2MDQ2NSA4NDUuOTAxMTYyNzkwNjk3NiAyMjk4LjM5MjQ0MTg2MDQ2NSA4NDEuMzQ0NDc2NzQ0MTg2MVEyMjk4LjM5MjQ0MTg2MDQ2NSA4MzYuNjQ5NzA5MzAyMzI1NiAyMjk3LjkwOTE1Njk3Njc0NDMgODMzLjU0Mjg3NzkwNjk3NjdRMjI5Ny40MjU4NzIwOTMwMjM0IDgzMC40MzYwNDY1MTE2Mjc5IDIyOTUuNDkyNzMyNTU4MTM5MyA4MjguNzc5MDY5NzY3NDQxOFEyMjkzLjU1OTU5MzAyMzI1NTcgODI3LjEyMjA5MzAyMzI1NTggMjI4OS43NjIzNTQ2NTExNjI3IDgyNi4zNjI2NDUzNDg4MzczUTIyODUuOTY1MTE2Mjc5MDY5NyA4MjUuNjAzMTk3Njc0NDE4NyAyMjc5LjA2MTA0NjUxMTYyOCA4MjUuNjAzMTk3Njc0NDE4N0gyMjU3Ljc5NjUxMTYyNzkwN1oiLz48L3N2Zz4=";
const D = window.MC_DATA, G = window.MC_GEOM, T = G.TYPES;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nf = (x, d = 0) => Number(x || 0).toLocaleString("ro-RO", { minimumFractionDigits: d, maximumFractionDigits: d });
const lei = x => nf(x, 2) + " lei";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o));
const today = () => new Date().toISOString().slice(0, 10);
const fdate = d => d ? new Date(d).toLocaleDateString("ro-RO") : "";
function toast(t) { const e = $("toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 2600); }
const STATUS = ["ofertă", "acceptat", "comandă furnizor", "în producție", "montat", "încasat", "refuzat"];

/* ================= STOCARE (IndexedDB, cu rezervă în memorie) ================= */
const DB = (() => {
  let db = null; const mem = { kv: {}, files: {} };
  const open = () => new Promise(res => { try { const r = indexedDB.open("metcon-garduri", 1); r.onupgradeneeded = () => { r.result.createObjectStore("kv"); r.result.createObjectStore("files"); }; r.onsuccess = () => { db = r.result; res(); }; r.onerror = () => res(); } catch (e) { res(); } });
  const tx = (st, mode, fn) => new Promise(res => { if (!db) return res(fn(null)); try { const t = db.transaction(st, mode), s = t.objectStore(st), r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => res(null); } catch (e) { res(null); } });
  return {
    open,
    get: async (st, k) => db ? tx(st, "readonly", s => s.get(k)) : mem[st][k],
    set: async (st, k, v) => db ? tx(st, "readwrite", s => s.put(v, k)) : (mem[st][k] = v),
    del: async (st, k) => db ? tx(st, "readwrite", s => s.delete(k)) : delete mem[st][k],
    keys: async st => db ? tx(st, "readonly", s => s.getAllKeys()) : Object.keys(mem[st]),
  };
})();

/* ================= STARE ================= */
let ST = null;           // { settings, catalog, clients, projects, cur }
const FILES = {};        // cache fișiere proiect curent: id -> {name,kind,type,data}
const SHAPES = {};       // cache DXF parsat: id -> poligoane
function freshState() {
  return { v: 1, settings: clone(D.settings), catalog: { tubes: clone(D.tubes), mats: clone(D.mats), formats: clone(D.formats), hw: clone(D.hw), stock: { sheets: { "2-DC01|1250x2500": 3 }, offcuts: [] } }, clients: [], projects: [], models: [], cur: null };
}
function deepMerge(a, b) { for (const k in b) { if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && a[k] && typeof a[k] === "object") deepMerge(a[k], b[k]); else if (!(k in a)) a[k] = b[k]; } return a; }
let saveT; function save() { clearTimeout(saveT); saveT = setTimeout(() => { DB.set("kv", "state", ST); if (window.MC_SYNC) window.MC_SYNC.push(); }, 300); }
const S = () => ST.settings, C = () => ST.catalog;
const curP = () => ST.projects.find(p => p.id === ST.cur);
const client = id => ST.clients.find(c => c.id === id);
const ctx = {
  hw: id => C().hw.find(h => h.id === id),
  mat: id => C().mats.find(m => m.id === id),
  matT: id => (C().mats.find(m => m.id === id) || { t: 2 }).t,
  shapes: id => SHAPES[id] || [],
};
function sampleProject() {
  const L = S().learn, mk = (t, o = {}) => ({ ...G.defs(t, L), ...o, id: uid() });
  return { id: uid(), nr: S().nextOffer, date: today(), clientId: null, clientName: "Familia ...", loc: "", status: "ofertă", title: "Gard + porți model valuri",
    els: [mk("autoportanta", { label: "Poartă acces auto – autoportantă", intr: 100, coada: 1275, car: 150, HL: 1550 }), mk("mica", { label: "Poartă acces pietonal" }), mk("batanta2", { label: "Poartă acces auto – batantă" }),
      ...[1700, 1707, 1917, 1917, 1962].map((L2, i) => mk("racla", { L: L2, H: 1040, decor: 6, soclu: 600, label: `Raclă gard ${i + 1}` }))],
    files: [], montaj: { incl: true, zile: null }, transport: null, priceOverride: null, pricingMode: null,
    offer: { termen: "3–4 săptămâni de la avans", note: "", showEl: false, promo: "" }, prod: { done: {}, consumed: false }, comanda: { trimisa: false, primita: false }, contract: {} };
}

/* ================= CALCUL ================= */
const pl = (n, unu, multe) => `${n} ${n === 1 ? unu : multe}`;
const posV = (v, d) => (Number.isFinite(+v) && +v > 0 ? +v : d);
// „decupată laser” doar dacă există decupaje; numește toate modelele folosite (O-3)
function panouTxt(r) {
  const nume = { valuri: "valuri", fante: "fante", dxf: "model personalizat" }, ms = new Set();
  let plin = 0, tot = 0;
  for (const e of r.els) for (const q of e.panels) { if (q.copy) continue; tot++; if (q.model === "plin" || !(q.sl && q.sl.length)) plin++; else ms.add(nume[q.model] || q.model); }
  if (!tot || plin === tot) return "plină";
  return `decupată laser – ${[...ms].join(", ")}${plin ? " (unele panouri pline)" : ""}`;
}
let R = null;
function compute(p) {
  const s = S(), els = p.els.map((e, i) => G.build(fărăTenc(p) && "decor" in e ? { ...e, decor: 0 } : e, i, s, ctx));
  // coduri piese
  els.forEach((e, i) => e.pieces.forEach((pc, j) => pc.code = `E${i + 1}-${String(j + 1).padStart(2, "0")}`));
  const pieces = els.flatMap(e => e.pieces), byMat = {};
  // piese mici (prinderi, capace, plăcuțe) din resturi / stoc: nu cumpără bare și foi întregi (T-9)
  const MICI = p.pieseMici === "din resturi / stoc", miciTub = MICI ? pieces.filter(x => x.len <= 100) : [];
  pieces.filter(x => !miciTub.includes(x)).forEach(x => (byMat[x.mat] = byMat[x.mat] || []).push(x));
  const offcuts = C().stock.offcuts || [], cuts = {};
  // după lansare, stocul pe care l-a luat proiectul nu mai e în catalog: se folosește ce s-a rezervat la lansare (T-3)
  const rez = p.prod.consumed ? p.prod.rezervat || { sheets: {}, offcuts: [] } : null;
  for (const m in byMat) cuts[m] = G.optimize(byMat[m], s, (rez ? rez.offcuts : offcuts).filter(o => o.mat === m));
  // panouri + plăci
  const parts = [];
  els.forEach(e => {
    const z = e.panels.filter(q => !q.copy).map(q => G.zone(q, s)), elZone = z.length ? { x0: Math.min(...z.map(a => a.x0)), y0: Math.min(...z.map(a => a.y0)), x1: Math.max(...z.map(a => a.x1)), y1: Math.max(...z.map(a => a.y1)) } : null;
    e.panels.forEach(q => { q.out = G.outline(q.w, q.h, s); q.sl = G.patternFor(q, s, ctx, elZone).map(pl => pl.map(([x, y]) => [x - q.bx, y - q.by])); });
    e.panels.forEach((q, k) => { if (q.copy) { const src = e.panels.find(a => !a.copy); q.sl = src.sl; } });
    e.plates.forEach(q => { q.el = e.idx; });
    parts.push(...e.panels, ...e.plates);
  });
  parts.forEach((q, k) => { q.code = q.plate ? `L${k + 1}` : `T${k + 1}`; q.cutLen = G.perim(q.out) + q.sl.reduce((a, b) => a + G.perim(b), 0); });
  // nesting pe material
  const miciTabla = MICI ? parts.filter(q => q.plate) : [];
  const byM = {}; parts.filter(q => !miciTabla.includes(q)).forEach(q => (byM[q.mat] = byM[q.mat] || []).push(q));
  const nests = {};
  for (const m in byM) { const stock = {}; for (const f of C().formats) stock[f.id] = (rez ? rez.sheets : C().stock.sheets)[`${m}|${f.id}`] || 0; nests[m] = G.nest(byM[m], C().formats, stock, s.spacing); }
  // costuri
  const sheetPrice = (m, f) => { const mt = ctx.mat(m) || { t: 2, leiKg: 7 }; return f.w * f.h / 1e6 * mt.t * 7.85 * mt.leiKg; };
  const tubeLines = [], sheetLines = [], hwLines = [];
  for (const m in cuts) { const pr = (C().tubes[m] || {}).price || 0, c = cuts[m], usedOc = c.used.reduce((a, o) => a + o.len, 0); tubeLines.push({ m, n: c.bars.length, pr, val: c.bars.length * pr + (s.cost.stocInCost ? usedOc / s.bar * pr : 0), oc: c.used.length, net: byMat[m].reduce((a, x) => a + x.len, 0), kg: c.bars.length * s.bar / 1000 * G.kgmK(m), sup: (C().tubes[m] || {}).supplier || "Stift" }); }
  for (const m in nests) { const agg = {}; nests[m].sheets.forEach(sh => { const k = sh.f.id + (sh.stock ? "|stoc" : ""); agg[k] = agg[k] || { m, f: sh.f, stock: sh.stock, n: 0, pr: sheetPrice(m, sh.f) }; agg[k].n++; }); for (const k in agg) { const a = agg[k]; a.val = a.n * a.pr * (a.stock && !s.cost.stocInCost ? 0 : 1); a.kg = a.n * a.f.w * a.f.h / 1e6 * ctx.matT(m) * 7.85; sheetLines.push(a); } }
  const hwQ = {}; els.forEach(e => { for (const k in e.hw) hwQ[k] = (hwQ[k] || 0) + e.hw[k]; });
  for (const id in hwQ) { const h = ctx.hw(id) || { name: id, price: 0, supplier: "—" }; hwLines.push({ id, name: h.name, q: hwQ[id], pr: h.price, val: hwQ[id] * h.price, sup: h.supplier || "—" }); }
  const panArea = els.reduce((a, e) => a + e.panels.reduce((b, q) => b + q.w * q.h / 1e6, 0), 0);
  const tubeArea = pieces.reduce((a, x) => { const d = G.td(x.mat); return a + 2 * (d.a + d.b) / 1000 * x.len / 1000; }, 0);
  const steelKg = pieces.reduce((a, x) => a + G.kgmK(x.mat) * x.len / 1000, 0) + parts.reduce((a, q) => a + q.w * q.h / 1e6 * ctx.matT(q.mat) * 7.85, 0);
  const paintM2 = tubeArea + 2 * panArea, laserM = parts.reduce((a, q) => a + q.cutLen, 0) / 1000;
  const elLab = els.map((e, i) => e.blocked ? 0 : (+p.els[i].oameni || 0) * (+p.els[i].zile || 0) * (e.q || 1));
  const labDays = elLab.reduce((a, b) => a + b, 0);
  const nEl = els.reduce((a, e) => a + (e.blocked ? 0 : e.q || 1), 0);
  const montZile = p.montaj.zile ?? Math.max(0.5, Math.round(nEl * s.montaj.zilePerEl * 2) / 2);
  const oameniM = posV(s.montaj.oameni, D.settings.montaj.oameni), montaj = p.montaj.incl ? oameniM * montZile * s.cost.omZi : 0;
  const transport = p.transport ?? s.cost.transport;
  const lines = [
    ["Țeavă", tubeLines.reduce((a, x) => a + x.val, 0)], ["Tablă și plăci", sheetLines.reduce((a, x) => a + x.val, 0)],
    ...(MICI ? [["Piese mici din resturi / stoc (valoare material)", miciTub.reduce((a, x) => a + x.len / posV(s.bar, D.settings.bar) * ((C().tubes[x.mat] || {}).price || 0), 0) + miciTabla.reduce((a, q) => { const mt = ctx.mat(q.mat) || { t: 2, leiKg: 7 }; return a + q.w * q.h / 1e6 * mt.t * 7.85 * mt.leiKg; }, 0)]] : []), ["Feronerie și ancore", hwLines.reduce((a, x) => a + x.val, 0)],
    ["Consumabile (sârmă, gaz, discuri)", steelKg * s.cost.consumKg], [`Vopsire electrostatică (${nf(paintM2, 1)} m²)`, paintM2 * s.cost.vopsireM2],
    [`Debitare laser (${nf(laserM, 0)} m)`, laserM * s.cost.laserM], [`Manoperă atelier (${nf(labDays, 1)} om-zile)`, labDays * s.cost.omZi],
    [`Montaj (${pl(oameniM, "om", "oameni")} × ${pl(montZile, "zi", "zile")})`, montaj], ["Transport", transport]];
  const cost = lines.reduce((a, l) => a + l[1], 0);
  // prețuri
  const mode = p.pricingMode || s.pricing.mode;
  const elArea = els.map(e => e.area || 0), totalArea = elArea.reduce((a, b) => a + b, 0);
  const priceAdaos = cost * (1 + s.pricing.adaos / 100);
  const priceM2 = els.reduce((a, e, i) => a + elArea[i] * (s.pricing.m2[e.type] || 700), 0);
  let price = mode === "m2" ? priceM2 : priceAdaos;
  if (p.priceOverride) price = +p.priceOverride;
  // repartizare pe elemente
  const share = mode === "m2" ? els.map((e, i) => elArea[i] * (s.pricing.m2[e.type] || 700)) : els.map((e, i) => {
    const t = e.pieces.reduce((a, x) => a + x.len * ((C().tubes[x.mat] || {}).price || 0) / s.bar, 0), ar = e.panels.reduce((a, q) => a + q.w * q.h / 1e6, 0), tb = [...e.panels, ...e.plates].reduce((a, q) => { const mt = ctx.mat(q.mat) || { t: 2, leiKg: 7 }; return a + q.w * q.h / 1e6 * mt.t * 7.85 * mt.leiKg; }, 0);
    if (e.blocked) return 0; const h = Object.entries(e.hw).reduce((a, [k, q]) => a + q * ((ctx.hw(k) || {}).price || 0), 0); return t + tb + h + elLab[i] * s.cost.omZi + ar * 2 * s.cost.vopsireM2 + 1; });
  const shs = share.reduce((a, b) => a + b, 0) || 1; els.forEach((e, i) => e.price = price * share[i] / shs);
  // din tabul Ofertă: preț scris de mână pe element și rânduri în plus; se păstrează fără TVA, ca să nu depindă de cota aleasă
  const OF = p.offer || {}, tv0 = 1 + s.tva / 100, ovs = OF.elPr || {}, extra = (OF.extra || []).filter(x => x && +x.v);
  let prEd = false;
  els.forEach((e, i) => { const v = ovs[p.els[i].id]; if (v != null && v !== "" && isFinite(+v)) { e.priceCalc = e.price; e.price = +v * tv0; e.prOv = true; prEd = true; } });
  const extraG = extra.reduce((a, x) => a + +x.v * tv0, 0);
  if (prEd || extra.length) price = els.reduce((a, e) => a + (e.price || 0), 0) + extraG;
  R = { extraG, prEd, els, pieces, byMat, cuts, parts, nests, tubeLines, sheetLines, hwLines, lines, cost, price, priceAdaos, priceM2, mode, profit: price - cost, steelKg, paintM2, laserM, panArea, totalArea, montZile, labDays };
  return R;
}

/* ================= DESEN FAȚĂ ================= */
const path = (pts, ox, oy, H) => "M" + pts.map(([x, y]) => `${(x + ox).toFixed(1)} ${(H - (y + oy)).toFixed(1)}`).join("L") + "Z";
function frontSVG(r, opt = {}) {
  const post = 380, gap = 40, H0 = 2000, bg = opt.print ? { con: "#cfcdc6", mut: "#666" } : { con: "var(--con)", mut: "var(--mut)" };
  let x = 0, o = [], postRect = () => { o.push(`<rect x="${x}" y="${H0 - 1850}" width="${post}" height="1850" fill="${bg.con}"/>`); x += post + gap; };
  if (!r.els.length) return "";
  postRect();
  r.els.forEach((e, i) => { for (let rep = 0; rep < (e.type === "racla" ? e.q || 1 : 1); rep++) {
    const yb = e.yb || 0;
    if (e.soclu) o.push(`<rect x="${x - gap}" y="${H0 - e.soclu}" width="${e.W + 2 * gap}" height="${e.soclu}" fill="${bg.con}" opacity=".75"/>`);
    for (const [rx, ry, rw, rh] of e.rects) o.push(`<rect x="${(x + rx).toFixed(1)}" y="${(H0 - (yb + ry + rh)).toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="#2f3438"/>`);
    if (e.diag) o.push(`<line x1="${x + e.diag[0][0]}" y1="${H0 - yb - e.diag[0][1]}" x2="${x + e.diag[1][0]}" y2="${H0 - yb - e.diag[1][1]}" stroke="#2f3438" stroke-width="55"/>`);
    // cărucioarele autoportantei, cu cote pentru montaj: față de marginea luminii și interaxul dintre ele
    if (e.carts) { const [c1, c2] = e.carts, cy = H0 - yb, fs = 90, cl = bg.mut;
      e.carts.forEach((cx, k) => o.push(`<rect x="${x + cx - 90}" y="${cy}" width="180" height="${Math.max(40, yb - 10)}" fill="#8a9196"/><text x="${x + cx}" y="${cy + Math.max(40, yb - 10) / 2 + 30}" font-size="80" text-anchor="middle" fill="#fff" font-family="Barlow, Arial, sans-serif">C${k + 1}</text>`));
      const dim = (xa, xb, y, t) => o.push(`<line x1="${x + xa}" y1="${y}" x2="${x + xb}" y2="${y}" stroke="${cl}" stroke-width="8"/><line x1="${x + xa}" y1="${y - 30}" x2="${x + xa}" y2="${y + 30}" stroke="${cl}" stroke-width="8"/><line x1="${x + xb}" y1="${y - 30}" x2="${x + xb}" y2="${y + 30}" stroke="${cl}" stroke-width="8"/><text x="${x + (xa + xb) / 2}" y="${y - 20}" font-size="${fs}" text-anchor="middle" fill="${cl}" font-family="Barlow, Arial, sans-serif">${t}</text>`);
      const yd = cy - e.H - 60; dim(e.clad, c1, yd, nf(c1 - e.clad)); dim(c1, c2, yd, "C " + nf(c2 - c1)); }
    e.panels.filter(q => e.drawAll || !q.copy).forEach(q => { let d = path(q.out, x + q.bx, yb + q.by, H0); for (const s of q.sl) d += path(s, x + q.bx, yb + q.by, H0); o.push(`<path d="${d}" fill="#383e42" fill-rule="evenodd"/>`); });
    if (!opt.print) o.push(`<text x="${x + e.W / 2}" y="${H0 + 150}" font-size="130" text-anchor="middle" fill="${bg.mut}" font-family="Barlow, Arial, sans-serif">${i + 1}. ${esc(e.name)}${e.type === "racla" && e.q > 1 ? ` (${rep + 1}/${e.q})` : e.q > 1 ? " ×" + e.q : ""}</text>`);
    x += e.W + gap; postRect();
  } });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x} ${H0 + (opt.print ? 40 : 200)}"${opt.print ? ` width="${x / 4}" height="${(H0 + 40) / 4}"` : ""}><line x1="0" y1="${H0}" x2="${x}" y2="${H0}" stroke="${bg.mut}" stroke-width="10"/>${o.join("")}</svg>`;
}
function setFront() { const w = $("drawWrap"); if (w) w.innerHTML = (frontSVG(R) || '<svg viewBox="0 0 100 4"></svg>').replace("<svg", '<svg id="front" role="img" aria-label="Vedere din față"'); }
const svgInner = s => s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");

/* ================= INTERFAȚĂ ================= */
const PVIEWS = ["configurator", "debitare", "tabla", "costuri", "oferta", "productie", "comanda", "randari", "fisiere", "contract"];
const GVIEWS = ["proiecte", "modele", "clienti", "catalog", "setari"];
let VIEW = "proiecte";
function route() {
  const h = (location.hash || "").slice(1);
  VIEW = [...PVIEWS, ...GVIEWS].includes(h) ? h : (curP() ? "configurator" : "proiecte");
  if (PVIEWS.includes(VIEW) && !curP()) VIEW = "proiecte";
  render();
}
function go(v) { history.replaceState(null, "", "#" + v); route(); }
function render() {
  const p = curP(), inP = PVIEWS.includes(VIEW) && p;
  document.querySelectorAll("#gnav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + VIEW));
  document.querySelectorAll("#pnav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + VIEW));
  $("pnav").classList.toggle("hide", !inP); $("drawWrap").classList.toggle("hide", !inP);
  if (inP) {
    // o eroare de calcul nu are voie să lase aplicația albă: arătăm mesajul, iar Setările rămân accesibile din meniu
    try { compute(p); } catch (err) { console.error(err); $("phead").innerHTML = ""; $("drawWrap").classList.add("hide");
      $("view").innerHTML = `<div class="card"><div class="warn">Calculul proiectului a dat eroare (${esc(err && err.message || err)}). Verifică valorile din Setări → Reguli de fabricație și din elementele proiectului.</div></div>`; afterRender(); return; }
    renderHead(); setFront();
  }
  else $("phead").innerHTML = "";
  const fn = { configurator: vConfig, debitare: vCuts, tabla: vSheets, costuri: vCosts, oferta: vOffer, productie: vProd, comanda: vOrder, randari: vRender, fisiere: vFiles, contract: vContract, proiecte: vProjects, modele: vModels, clienti: vClients, catalog: vCatalog, setari: vSettings }[VIEW];
  $("view").innerHTML = fn ? fn() : "";
  afterRender();
}
let afterFns = []; function afterRender() { afterFns.forEach(f => f()); afterFns = []; labelTables(); }
function labelTables() { document.querySelectorAll("#view table.stack").forEach(t => { const hs = [...t.querySelectorAll("thead th")].map(th => th.textContent); t.querySelectorAll("tbody tr").forEach(tr => [...tr.children].forEach((td, i) => { if (hs[i]) td.dataset.l = hs[i]; })); }); }
function renderHead() {
  const p = curP(), s = S(), bad = R.profit < 0, m2 = R.totalArea ? R.price / R.totalArea : 0;
  $("phead").innerHTML = `<div class="phead">
   <div class="f" style="flex:2 1 220px"><label for="hClient">Client</label><input id="hClient" data-p="clientName" value="${esc(p.clientName)}" list="clList"></div>
   <div class="f" style="flex:2 1 200px"><label for="hLoc">Localitate</label><input id="hLoc" data-p="loc" value="${esc(p.loc)}"></div>
   <div class="f" style="flex:1 1 100px"><label for="hNr">Ofertă nr.</label><input id="hNr" data-p="nr" value="${esc(p.nr)}"></div>
   <div class="f" style="flex:1 1 150px"><label for="hSt">Status</label><select id="hSt" data-p="status">${STATUS.map(x => `<option ${x === p.status ? "selected" : ""}>${x}</option>`).join("")}</select></div>
   <datalist id="clList">${ST.clients.map(c => `<option value="${esc(c.name)}">`).join("")}</datalist></div>
   <div class="kpis" id="kpis">${kpis()}</div>`;
}
function kpis() { const m2 = R.totalArea ? R.price / R.totalArea : 0, nb = R.tubeLines.reduce((a, x) => a + x.n, 0), ns = R.sheetLines.reduce((a, x) => a + x.n, 0);
  return [["big", lei(R.price), "preț client (cu TVA)"], ["", lei(R.cost), "cost intern"], [R.profit < 0 ? "bad" : "", lei(R.profit), "profit"], ["", nf(m2) + " lei/m²", `preț pe m² (${nf(R.totalArea, 1)} m²)`], ["", pl(nb, "bară", "bare") + " · " + pl(ns, "foaie", "foi"), "de comandat / folosit"], ["", nf(R.steelKg) + " kg", "oțel în produs"]]
  .map(([c, v, l]) => `<div class="kpi ${c}"><b>${esc(v)}</b><span>${l}</span></div>`).join(""); }

/* ---------- câmpuri ---------- */
const TENC = ["tencuială mai târziu", "stâlpi deja tencuiți", "fără tencuială"];
const fărăTenc = p => p && (p.tencuiala === TENC[1] || p.tencuiala === TENC[2]);
const SEL_LBL = { fante: "fante cu capete rotunde", plin: "tablă plină (fără decupaj)" };
// sub „Sursa modelului = galerie”: butonul cu pozele și lista de modele
function galRow(i, e, rosu) {
  const ms = ST.models || [];
  if (!ms.length) return `<small class="note">Galeria e goală: adaugă modele în tabul Modele sau alege „generat de aplicație”.</small>`;
  return `<div style="display:flex;gap:6px;margin-top:6px"><button class="sm" data-pick="${i}">Galerie…</button><select id="lib${i}" data-lib="${i}" style="flex:1" aria-label="Model din galerie"${rosu}><option value="">— alege modelul —</option>${ms.map(m => `<option value="${m.id}" ${e.lib === m.id ? "selected" : ""}>${esc(m.name)}</option>`).join("")}</select></div>`;
}
function field(i, e, f, b) {
  let [k, lab, kind, , opts] = f, id = `e${i}_${k}`, v = e[k];
  // o opțiune debifată (traversă, bătută, panou jos, model, montaj stâlp) își ascunde câmpurile
  if (!G.fieldOn(e, k)) return "";
  // tencuiala se alege pe proiect: cu stâlpii deja tencuiți (sau fără) nu se mai scade nimic (R-5)
  if (k === "decor" && fărăTenc(curP())) return "";
  const rosu = b && (b.missing || []).includes(k) ? ' style="border-color:#c0392b;background:#fdecea;color:#7a1f14"' : "";
  if ((k === "trav" || k === "cuBat" || k === "pjos") && v == null) v = G.selVal(e, k);
  if (k === "vs" && T[e.t].f.some(x => x[0] === "trav") && !G.hasTrav(e)) lab = "Valuri pe panou";
  if (k === "dxf") { const fl = [...(curP().files || []).filter(x => x.kind === "dxf"), ...(ST.models || []).filter(m => m.dxfId).map(m => ({ id: m.dxfId, name: "Galerie: " + m.name }))]; return `<div class="f"><label for="${id}">${lab}</label><select id="${id}" data-e="${i}" data-k="${k}"><option value="">— alege —</option>${fl.map(x => `<option value="${x.id}" ${x.id === v ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>${fl.length ? "" : `<small class="note">Încarcă DXF-ul în tabul Fișiere</small>`}</div>`; }
  if (kind === "tube") return `<div class="f"><label for="${id}">${lab}</label><select id="${id}" data-e="${i}" data-k="${k}">${f[3] === null ? `<option value="" ${v ? "" : "selected"}>— ca rama (${esc(e.prof)}) —</option>` : ""}${Object.keys(C().tubes).map(t => `<option ${t === v ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
  if (kind === "mat") return `<div class="f"><label for="${id}">${lab}</label><select id="${id}" data-e="${i}" data-k="${k}">${C().mats.map(m => `<option value="${m.id}" ${m.id === v ? "selected" : ""}>${m.t} mm ${esc(m.grade)}</option>`).join("")}</select></div>`;
  if (k === "src") v = G.srcOf(e);
  if (kind === "sel") return `<div class="f"><label for="${id}">${lab}</label><select id="${id}" data-e="${i}" data-k="${k}"${rosu}>${opts.map(o => `<option value="${o}" ${o === v ? "selected" : ""}>${SEL_LBL[o] || o}</option>`).join("")}</select>${k === "src" && v === "galerie" ? galRow(i, e, rosu) : ""}</div>`;
  if (kind.startsWith("hw:")) { const cat = kind.slice(3); return `<div class="f"><label for="${id}">${lab}</label><select id="${id}" data-e="${i}" data-k="${k}"><option value="-">— fără —</option>${C().hw.filter(h => h.cat === cat).map(h => `<option value="${esc(h.id)}" ${h.id === v ? "selected" : ""}>${esc(h.name)} · ${nf(h.price, 2)} lei</option>`).join("")}</select></div>`; }
  const dl = Array.isArray(opts) && kind === "mm" ? `<datalist id="${id}_l">${opts.map(o => `<option value="${o}">`).join("")}</datalist>` : "";
  return `<div class="f"><label for="${id}">${lab}${kind === "mm" ? " (mm)" : ""}</label><input type="number" inputmode="decimal" step="any" id="${id}" data-e="${i}" data-k="${k}" value="${esc(v ?? "")}"${dl ? ` list="${id}_l"` : ""}${rosu}>${dl}</div>`;
}
function resLine(b) { if (b.blocked) return `<span><b>Necalculat</b> – completează câmpurile de mai jos</span>`; return `<span>Gabarit: <b>${nf(b.W)} × ${nf(b.H)} mm</b></span><span>Piese țeavă: <b>${b.pieces.length}</b></span><span>Panouri: <b>${b.panels.length}</b> ${[...new Set(b.panels.map(q => q.w + "×" + q.h))].join(", ")}</span>${(b.diags || []).length ? `<span>Diagonale: ${b.diags.map(d => `<b>${d.nm} ${nf(d.d)}</b>`).join(", ")} mm (±2)</span>` : ""}${b.kg ? `<span>Greutate: <b>${nf(b.kg)} kg</b></span>` : ""}<span>Suprafață: <b>${nf(b.area, 2)} m²</b></span><span>Preț în ofertă: <b>${lei(b.price)}</b></span>`; }
function vConfig() {
  const p = curP();
  return `<div class="card"><h3>Adaugă element</h3><div class="pick">${Object.entries(T).map(([k, t]) => `<button data-add="${k}">+ ${t.name}</button>`).join("")}</div></div>
  ${p.els.map((e, i) => { const b = R.els[i]; return `<div class="card" id="el${i}"><header><h3><span class="tag">${i + 1}</span> ${esc(T[e.t].name)}</h3><div class="bar" style="margin:0"><button class="sm" data-up="${i}" aria-label="Mută în sus">↑</button><button class="sm" data-dup="${i}">Duplică</button><button class="sm del" data-del="${i}">Șterge</button></div></header>
   <div class="f" style="margin-bottom:10px"><label for="lab${i}">Denumire în ofertă</label><input id="lab${i}" data-e="${i}" data-k="label" value="${esc(e.label || "")}" placeholder="${esc(T[e.t].name)}"></div>
   <div class="grid">${T[e.t].f.map(f => field(i, e, f, b)).join("")}</div>
   <div class="res" id="res${i}">${resLine(b)}</div><div id="warn${i}">${b.warn.map(w => `<div class="warn">${esc(w)}</div>`).join("")}</div></div>`; }).join("") || `<div class="card empty">Proiectul nu are încă elemente. Alege mai sus ce vrei să calculezi.</div>`}
  <div class="card"><h3>Montaj, transport și preț</h3><div class="grid">
   <div class="f"><label for="pmici">Piese mici (prinderi, capace, plăcuțe)</label><select id="pmici" data-p="pieseMici">${["de cumpărat", "din resturi / stoc"].map(o => `<option ${(p.pieseMici || "de cumpărat") === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>
   <div class="f"><label for="tenc">Tencuiala decorativă pe stâlpi</label><select id="tenc" data-p="tencuiala">${TENC.map(o => `<option ${(p.tencuiala || TENC[0]) === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>
   <div class="f chk"><input type="checkbox" id="mInc" data-p="montaj.incl" ${p.montaj.incl ? "checked" : ""}><label for="mInc">Montaj inclus</label></div>
   <div class="f"><label for="mZ">Zile montaj (${S().montaj.oameni} oameni)</label><input type="number" step="0.5" id="mZ" data-p="montaj.zile" value="${p.montaj.zile ?? ""}" placeholder="auto: ${R.montZile}"></div>
   <div class="f"><label for="tr">Transport (lei)</label><input type="number" id="tr" data-p="transport" value="${p.transport ?? ""}" placeholder="${S().cost.transport}"></div>
   <div class="f"><label for="pm">Mod de calcul preț</label><select id="pm" data-p="pricingMode"><option value="">implicit (${S().pricing.mode === "m2" ? "lei/m²" : "cost + adaos"})</option><option value="adaos" ${p.pricingMode === "adaos" ? "selected" : ""}>cost + adaos ${S().pricing.adaos}%</option><option value="m2" ${p.pricingMode === "m2" ? "selected" : ""}>preț pe m²</option></select></div>
   <div class="f"><label for="po">Preț final rotunjit (lei, opțional)</label><input type="number" id="po" data-p="priceOverride" value="${p.priceOverride ?? ""}" placeholder="${Math.round(R.mode === "m2" ? R.priceM2 : R.priceAdaos)}"></div></div>
   <div class="res"><span>Cost + adaos: <b>${lei(R.priceAdaos)}</b> (${nf(R.priceAdaos / (R.totalArea || 1))} lei/m²)</span><span>Preț pe m²: <b>${lei(R.priceM2)}</b></span><span>Profit la prețul ales: <b>${lei(R.profit)}</b> (${nf(100 * R.profit / (R.price || 1), 1)}%)</span></div></div>`;
}

/* ---------- debitare ---------- */
function vCuts() {
  let h = `<div class="card"><h2>Țeavă – ce comanzi</h2><div class="scroll"><table class="stack"><thead><tr><th>Profil</th><th class="n">Bare noi</th><th class="n">Resturi din stoc</th><th class="n">Necesar net</th><th class="n">Pierdere</th><th class="n">kg</th><th class="n">Preț/bară</th><th class="n">Valoare</th></tr></thead><tbody>
   ${R.tubeLines.map(t => `<tr><td>${t.m}</td><td class="n">${t.n}</td><td class="n">${t.oc}</td><td class="n">${nf(t.net / 1000, 2)} m</td><td class="n">${t.n ? nf(100 * (1 - t.net / (t.n * S().bar)), 1) + "%" : "–"}</td><td class="n">${nf(t.kg)}</td><td class="n">${lei(t.pr)}</td><td class="n">${lei(t.val)}</td></tr>`).join("")}</tbody></table></div></div>`;
  for (const m in R.cuts) { const c = R.cuts[m];
    h += `<div class="card"><h3>${m} – plan de tăiere (tăietură ${S().kerf} mm)</h3>${c.tooLong.length ? `<div class="warn">Mai lungi de ${S().bar} mm: ${c.tooLong.map(x => esc(x.lab) + " " + x.len).join(", ")}</div>` : ""}
    <div class="scroll"><table class="stack"><thead><tr><th>Bara</th><th>Tăieturi (mm)</th><th>Repere [capete]</th><th class="n">Rest</th></tr></thead><tbody>
    ${c.used.map((b, i) => `<tr><td>rest stoc ${b.len}</td><td>${b.p.map(x => x.len).join(" + ")}</td><td>${b.p.map(x => `<b>${x.code}</b> ${esc(x.lab)} [${x.cut}]`).join("; ")}</td><td class="n">${b.free} mm</td></tr>`).join("")}
    ${c.bars.map((b, i) => `<tr><td>${i + 1}</td><td>${b.p.map(x => x.len).join(" + ")}</td><td>${b.p.map(x => `<b>${x.code}</b> ${esc(x.lab)} [${x.cut}]`).join("; ")}</td><td class="n">${b.free} mm</td></tr>`).join("")}</tbody></table></div></div>`; }
  return h + `<div class="bar"><button class="pri" data-dl="pachet">Pachet fabricație (.zip)</button><button data-dl="csv">Listă debitare (.csv)</button><button data-dl="fisa">Fișă producție (.html)</button></div>`;
}
/* ---------- tablă ---------- */
function sheetSVG(sh) {
  const sp = S().spacing, W = sh.f.h, H = sh.f.w; let d = "";
  for (const it of sh.items) { const q = it.p, tr = ([x, y]) => it.rot ? [it.y + sp + y, it.x + sp + (q.w - x)] : [it.y + sp + x, it.x + sp + y];
    const ps = a => "M" + a.map(v => tr(v).map(n => n.toFixed(1)).join(" ")).join("L") + "Z";
    d += `<path d="${ps(q.out)}${q.sl.map(ps).join("")}" fill="#383e42" fill-rule="evenodd"/>`; const c = tr([q.w / 2, q.h / 2]); if (!q.plate) d += `<text x="${c[0]}" y="${c[1]}" font-size="70" fill="#fff" text-anchor="middle" font-family="Barlow, Arial, sans-serif">${esc(q.code)}</text>`; }
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto"><rect width="${W}" height="${H}" fill="var(--con)"/>${d}</svg>`;
}
function vSheets() {
  let h = `<div class="card"><h2>Tablă și plăci – ce folosești</h2><div class="scroll"><table class="stack"><thead><tr><th>Material</th><th>Format</th><th class="n">Foi</th><th>Sursă</th><th class="n">Preț/foaie</th><th class="n">Valoare</th><th class="n">kg</th></tr></thead><tbody>
   ${R.sheetLines.map(a => `<tr><td>${esc(matName(a.m))}</td><td>${a.f.id}</td><td class="n">${a.n}</td><td>${a.stock ? "din stoc" : "de cumpărat"}</td><td class="n">${lei(a.pr)}</td><td class="n">${lei(a.val)}</td><td class="n">${nf(a.kg)}</td></tr>`).join("")}</tbody></table></div>
   <div class="res"><span>Panouri: <b>${nf(R.panArea, 2)} m²</b></span><span>Tăiere laser: <b>${nf(R.laserM, 1)} m</b></span><span>Decupaje: <b>${R.parts.reduce((a, q) => a + q.sl.length, 0)}</b></span></div>
   ${Object.values(R.nests).flatMap(n => n.bad).map(q => `<div class="warn">Nu încape pe niciun format: ${esc(q.nm)} ${q.w}×${q.h}</div>`).join("")}</div>`;
  for (const m in R.nests) h += `<h3 style="margin:10px 0">${esc(matName(m))}</h3><div class="sheets">${R.nests[m].sheets.map((sh, i) => `<figure>${sheetSVG(sh)}<figcaption>Foaia ${i + 1}: ${sh.f.id}${sh.stock ? " · din stoc" : ""} · ${sh.items.map(t => esc(t.p.code)).join(", ")}</figcaption></figure>`).join("")}</div>`;
  h += `<div class="card" style="margin-top:14px"><h3>Piese laser</h3><div class="scroll"><table class="stack"><thead><tr><th>Cod</th><th>Reper</th><th>Material</th><th class="n">Gabarit</th><th class="n">Decupaje</th><th class="n">Tăiere</th></tr></thead><tbody>
   ${R.parts.map(q => `<tr><td><b>${q.code}</b></td><td>E${q.el + 1} · ${esc(q.nm)}</td><td>${esc(matName(q.mat))}</td><td class="n">${q.w} × ${q.h}</td><td class="n">${q.sl.length}</td><td class="n">${nf(q.cutLen / 1000, 2)} m</td></tr>`).join("")}</tbody></table></div></div>
   <div class="bar"><button class="pri" data-dl="pachet">Pachet fabricație (.zip)</button><button data-dl="dxfPan">DXF piese separate</button><button data-dl="dxfFoi">DXF așezare foi</button><button data-dl="dxfAns">DXF vedere ansamblu</button></div>
   <p class="note">Pentru CypCut: importă „piese separate” dacă faci nesting în CypCut, sau „așezare foi” dacă tai direct foile. Straturi: TAIERE_CONTUR (alb), TAIERE_DECUPAJ (roșu).</p>`;
  return h;
}
const matName = id => { const m = ctx.mat(id); return m ? `${m.t} mm ${m.grade}` : id; };
/* ---------- costuri ---------- */
function vCosts() {
  const tv = 1 + S().tva / 100, row = (n, q, pr, v) => `<tr><td>${esc(n)}</td><td class="n">${q}</td><td class="n">${lei(pr)}</td><td class="n">${lei(v / tv)}</td><td class="n">${lei(v)}</td></tr>`;
  return `<div class="cols"><div class="card"><h2>Costuri interne</h2><table><thead><tr><th>Poziție</th><th class="n">Fără TVA</th><th class="n">Cu TVA</th></tr></thead><tbody>${R.lines.map(l => `<tr><td>${esc(l[0])}</td><td class="n">${lei(l[1] / tv)}</td><td class="n">${lei(l[1])}</td></tr>`).join("")}</tbody>
   <tfoot><tr><td>Cost total</td><td class="n">${lei(R.cost / tv)}</td><td class="n">${lei(R.cost)}</td></tr><tr><td>Preț client</td><td class="n">${lei(R.price / tv)}</td><td class="n">${lei(R.price)}</td></tr><tr><td>Profit</td><td class="n">${lei(R.profit / tv)}</td><td class="n">${lei(R.profit)}</td></tr></tfoot></table>
   <div class="res"><span>Marjă: <b>${nf(100 * R.profit / (R.price || 1), 1)}%</b></span><span>Preț/m²: <b>${nf(R.price / (R.totalArea || 1))} lei</b></span><span>Cost/m²: <b>${nf(R.cost / (R.totalArea || 1))} lei</b></span></div>
   ${R.profit < 0 ? `<div class="warn">Prețul ales e sub cost.</div>` : ""}</div>
   <div class="card"><h2>Pe elemente</h2><table class="stack"><thead><tr><th>Element</th><th class="n">m²</th><th class="n">Preț</th><th class="n">lei/m²</th></tr></thead><tbody>${R.els.map((e, i) => `<tr><td>${i + 1}. ${esc(e.name)}</td><td class="n">${nf(e.area, 2)}</td><td class="n">${lei(e.price)}</td><td class="n">${nf(e.price / (e.area || 1))}</td></tr>`).join("")}</tbody></table></div></div>
   <div class="card"><h3>Detaliu materiale</h3><div class="scroll"><table class="stack"><thead><tr><th>Material</th><th class="n">Cant.</th><th class="n">Preț unitar</th><th class="n">Fără TVA</th><th class="n">Cu TVA</th></tr></thead><tbody>
   ${R.tubeLines.map(t => row(`Țeavă ${t.m}`, t.n + " bare" + (t.oc ? ` + ${t.oc} resturi` : ""), t.pr, t.val)).join("")}
   ${R.sheetLines.map(a => row(`${matName(a.m)} ${a.f.id}${a.stock ? " (stoc)" : ""}`, a.n + " foi", a.pr, a.val)).join("")}
   ${R.hwLines.map(x => row(x.name, x.q + " buc", x.pr, x.val)).join("")}</tbody></table></div></div>
   <div class="bar"><button data-dl="devizcsv">Deviz intern (.csv)</button><button data-dl="deviz">Deviz intern (.html)</button></div>`;
}
/* ---------- ofertă ---------- */
// TVA pe ofertă: „inclus” (total cu TVA), „plus” (preț fără TVA, TVA se adaugă), „fara” (fără TVA); prețurile interne rămân cu cota din Setări
const TVA_MOD = [["inclus", "TVA inclus în preț"], ["plus", "preț fără TVA (TVA se adaugă)"], ["fara", "fără TVA"]];
function offTva(p) {
  const s = S(), o = p.offer || {}, mode = TVA_MOD.some(m => m[0] === o.tvaMode) ? o.tvaMode : "inclus", rate = o.tva == null || o.tva === "" ? +s.tva : +o.tva, tv0 = 1 + s.tva / 100;
  const fx = mode === "inclus" ? 1 + rate / 100 : 1, net = R.price / tv0;
  return { mode, rate, tv0, fx, net, show: g => g / tv0 * fx, total: net * (mode === "inclus" ? 1 + rate / 100 : 1) };
}
// textul unui câmp din ofertă: ce a scris Alex sau textul calculat; „@cale” scrie direct în proiect (titlu, termen, denumire element)
function offTxt(p, k, auto) { if (k.startsWith("@")) return auto; const t = (p.offer.txt || {})[k]; return t != null ? t : auto; }
function offerHTML(p, imgs = {}, ed = false) {
  const s = S(), cl = client(p.clientId), dt = fdate(p.date), name = p.clientName || (cl && cl.name) || "", r = R, tx = offTva(p);
  const T = (k, auto, st = "") => { const v = offTxt(p, k, auto ?? ""); return ed ? `<span data-o="${esc(k)}" data-auto="${esc(auto ?? "")}" contenteditable="true" class="oe" style="${st}">${esc(v)}</span>` : (st ? `<span style="${st}">${esc(v)}</span>` : esc(v)); };
  const on = (k, auto) => ed || offTxt(p, k, auto ?? "") !== ""; // un rând golit nu mai apare în ofertă
  const groups = { porti: r.els.filter(e => e.type !== "racla" && e.type !== "stalpi"), gard: r.els.filter(e => e.type === "racla" || e.type === "stalpi") };
  const dot = [...new Set(r.hwLines.filter(x => ["broasca", "maner", "kit"].includes((ctx.hw(x.id) || {}).cat)).map(x => x.name.replace(/\s*·.*$/, "").replace(/\s*\((?:preț|2 cărucioare)[^)]*\)/, "")))];
  const mats = [...new Set(p.els.map(e => matName(e.mat)))], frames = [...new Set(p.els.map(e => e.prof))];
  const pr = v => `<span style="white-space:nowrap">${lei(tx.show(v))}</span>`;
  const li = e => { const i = r.els.indexOf(e), id = p.els[i].id; return `<li><b>${T("@el:" + i + ":label", e.name)}</b>: ${T("ed:" + id, e.dimTxt || "")}${p.offer.showEl ? " – " + pr(e.price) : ""}</li>`; };
  const extra = (p.offer.extra || []).filter(x => x && (+x.v || (x.t || "").trim()));
  const logo = `<img src="${imgs.logo || s.logo || LOGO_DEF}" alt="${esc(s.firma)}" style="height:58px;width:auto;max-width:260px;display:block">`;
  const H3 = (k, auto, mt = 14) => `<h3 style="font:700 18px 'Barlow Condensed',Arial;margin:${mt}px 0 4px;color:#383e42">${T(k, auto)}</h3>`;
  const spec = (k, lab, auto) => on(k, auto) ? `<li><b>${lab}:</b> ${T(k, auto)}</li>` : "";
  const pachet = ["execuție", "vopsire", ...((p.transport ?? S().cost.transport) > 0 ? ["transport"] : []), ...(p.montaj.incl ? ["montaj"] : [])].join(", ").replace(/, ([^,]*)$/, " și $1");
  const row = (a, b, big) => `<tr><td style="padding:${big ? "10px 8px;font:700 20px 'Barlow Condensed',Arial" : "8px;border-bottom:1px solid #ddd"}">${a}</td><td style="padding:${big ? "10px 8px;text-align:right;font:700 24px 'Barlow Condensed',Arial" : "8px;border-bottom:1px solid #ddd;text-align:right"}">${b}</td></tr>`;
  const tot = tx.mode === "inclus" ? row("Valoare fără TVA", lei(tx.net)) + row(`TVA ${nf(tx.rate, tx.rate % 1 ? 1 : 0)}%`, lei(tx.total - tx.net)) + row("TOTAL GENERAL", lei(tx.total), 1)
    : tx.mode === "plus" ? row("TOTAL fără TVA", lei(tx.net), 1) + `<tr><td colspan="2" style="padding:4px 8px;font-size:13px;color:#555">La această valoare se adaugă TVA ${nf(tx.rate, tx.rate % 1 ? 1 : 0)}% (${lei(tx.net * tx.rate / 100)}).</td></tr>`
    : row("TOTAL GENERAL", lei(tx.net), 1);
  let sec = 0; const nr = () => ++sec + ". ";
  return `<div style="font-family:Barlow,Arial,sans-serif;color:#1d2124;padding:36px 40px;font-size:14px;line-height:1.5">
  <div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start;border-bottom:4px solid #383e42;padding-bottom:12px">
   <div>${logo}<div style="font-size:12px;color:#555;margin-top:4px">${esc(s.adresa)}<br>${esc(s.tel)}${s.email ? " · " + esc(s.email) : ""}${s.site ? " · " + esc(s.site) : ""}${s.certificari ? "<br>" + esc(s.certificari) : ""}</div></div>
   <div style="text-align:right"><div style="font:700 22px 'Barlow Condensed',Arial">${T("hdr", "OFERTĂ DE PREȚ")}</div>Nr. ${esc(p.nr)} / ${dt}<br>${T("valab", `Valabilă ${posV(s.valab, D.settings.valab)} zile`)}</div></div>
  <p style="margin:16px 0 6px">Către: <b>${T("catre", name + (p.loc ? ", " + p.loc : ""))}</b></p>
  <p style="margin:0 0 12px">${T("@title", p.title || "Execuție și montaj gard și porți metalice")}</p>
  ${groups.porti.length ? H3("h1", nr() + "Porți") + `<ul style="margin:0;padding-left:18px">${groups.porti.map(li).join("")}</ul>` : ""}
  ${groups.gard.length ? H3("h2", nr() + "Împrejmuire gard") + `<ul style="margin:0;padding-left:18px">${groups.gard.map(li).join("")}</ul>` : ""}
  ${extra.length ? H3("h4", nr() + "Alte poziții") + `<ul style="margin:0;padding-left:18px">${extra.map(x => `<li>${esc(x.t || "Poziție")}${+x.v ? ": " + pr(+x.v * tx.tv0).replace(">-", ">−") : ""}</li>`).join("")}</ul>` : ""}
  ${H3("h3", "Specificații tehnice", 16)}
  <ul style="margin:0;padding-left:18px">
   ${spec("sStr", "Structură", `cadru din țeavă rectangulară ${frames.map(f => f.replace(/x/g, "×")).join(", ")} mm, îmbinări sudate`)}
   ${spec("sPan", "Panouri", `tablă ${mats.join(", ")}, ${panouTxt(r)}`)}
   ${spec("sFin", "Finisaj", s.culoare || "")}
   ${dot.length ? spec("sDot", "Dotări", dot.join(", ")) : ""}
   ${p.els.some(e => e.automat && e.automat !== "fără") ? spec("sAut", "Automatizare", "porțile sunt pregătite pentru automatizare; motoarele și cremaliera nu sunt incluse") : ""}
   ${p.offer.note || ed ? `<li>${T("@offer.note", p.offer.note || "")}</li>` : ""}</ul>
  <table style="width:100%;border-collapse:collapse;margin-top:18px;font-size:15px">
   <tr style="background:#383e42;color:#fff"><td style="padding:8px">${T("pk1", "Pachet complet")}</td><td style="padding:8px;text-align:right">${T("pachet", pachet)}</td></tr>
   ${tot}</table>
  ${p.offer.promo || ed ? `<p style="margin:6px 0;font-weight:600">${T("@offer.promo", p.offer.promo || "")}</p>` : ""}
  <p style="margin-top:12px">${on("plata", s.plata) ? `<b>Plată:</b> ${T("plata", s.plata || "")}<br>` : ""}<b>Termen de execuție:</b> ${T("@offer.termen", p.offer.termen || "")}</p>
  ${on("final", "") && offTxt(p, "final", "") !== "" || ed ? `<p style="margin-top:8px">${T("final", "")}</p>` : ""}
  ${imgs.front ? `<div style="margin-top:18px"><div style="font-size:12px;color:#666;margin-bottom:4px">Vedere din față (schemă la scară)</div><img src="${imgs.front}" style="width:100%"></div>` : ""}
  ${(imgs.models || []).length ? `<div style="margin-top:18px;font-size:12px;color:#666">Model ales</div><div style="display:flex;gap:10px;flex-wrap:wrap">${imgs.models.map(m => `<figure style="margin:0;width:48%"><img src="${m.src}" style="width:100%;border-radius:4px"><figcaption style="font-size:12px">${esc(m.name)}</figcaption></figure>`).join("")}</div>` : ""}
  ${(imgs.renders || []).map(src => `<img src="${src}" style="width:100%;margin-top:14px;border-radius:4px">`).join("")}
  <p style="font-size:12px;color:#777;margin-top:22px">${T("multu", `Vă mulțumim! ${s.firma} · ${s.tel}`)}</p></div>`;
}
const offPrev = p => offerHTML(p, { renders: (p.files || []).filter(f => f.kind === "randare").map(f => (FILES[f.id] || {}).data).filter(Boolean), models: modelImgs(p) }, true);
// tabelul de prețuri din ofertă (prețurile se scriu cum apar în ofertă: cu sau fără TVA, după alegere)
function offPrices(p) {
  const tx = offTva(p), o = p.offer, cu = tx.mode === "inclus" ? "cu TVA" : "fără TVA";
  const rows = R.els.map((e, i) => { const id = p.els[i].id, ov = (o.elPr || {})[id], calc = e.prOv ? e.priceCalc : e.price;
    return `<tr><td>${i + 1}. ${esc(e.name)}</td><td class="n">${lei(tx.show(calc))}</td><td><input type="number" step="any" class="in" data-opr="${id}" value="${ov != null && ov !== "" ? Math.round(+ov * tx.fx * 100) / 100 : ""}" placeholder="${Math.round(tx.show(calc))}" style="max-width:130px"></td></tr>`; }).join("");
  const ex = (o.extra || []).map((x, i) => `<tr><td><input class="in" data-ox="${i}~t" value="${esc(x.t || "")}" placeholder="ex. Închizătoare cu clanță / Reducere"></td><td></td><td><input type="number" step="any" class="in" data-ox="${i}~v" value="${+x.v ? Math.round(+x.v * tx.fx * 100) / 100 : ""}" placeholder="lei" style="max-width:130px"> <button data-oxdel="${i}" title="Șterge rândul">✕</button></td></tr>`).join("");
  return `<table class="stack"><thead><tr><th>Poziție</th><th class="n">Calculat (${cu})</th><th>În ofertă (${cu})</th></tr></thead><tbody>${rows}${ex}</tbody>
   <tfoot><tr><td>Total în ofertă</td><td></td><td><b>${lei(tx.mode === "inclus" ? tx.total : tx.net)}</b>${tx.mode === "plus" ? ` + TVA ${nf(tx.rate, tx.rate % 1 ? 1 : 0)}%` : ""}</td></tr></tfoot></table>
   <p class="note">Profit la prețul din ofertă: <b>${lei(R.profit / tx.tv0)}</b> fără TVA (${nf(100 * R.profit / (R.price || 1), 1)}%).${R.profit < 0 ? " <b style=\"color:#c0392b\">Sub cost!</b>" : ""}</p>`;
}
// salvează un text scris direct pe ofertă; dacă e la fel cu textul calculat, nu se mai ține separat
function offSave(p, t) {
  const k = t.dataset.o, v = t.innerText.replace(/\s+/g, " ").trim(), auto = t.dataset.auto || "";
  if (k.startsWith("@")) { const path = k.slice(1);
    if (path.startsWith("el:")) { const [, i, f] = path.split(":"); p.els[+i][f] = v; const inp = $("lab" + i); if (inp) inp.value = v; }
    else { setPath(p, path.replace(/\./g, "~"), v); const inp = document.querySelector(`[data-p="${path}"]`); if (inp) inp.value = v; } }
  else { p.offer.txt = p.offer.txt || {}; if (v === auto) delete p.offer.txt[k]; else p.offer.txt[k] = v; }
  save();
}
// totalul de sub tabelul de prețuri, fără să redesenăm câmpul în care se scrie
function offPrTot(p) { const t = $("offPr"); if (!t) return; const tmp = document.createElement("div"); tmp.innerHTML = offPrices(p); const a = t.querySelector("tfoot"), b = tmp.querySelector("tfoot"); if (a && b) a.innerHTML = b.innerHTML; const n1 = t.querySelector("p.note"), n2 = tmp.querySelector("p.note"); if (n1 && n2) n1.innerHTML = n2.innerHTML; }
function vOffer() {
  const p = curP(), rends = (p.files || []).filter(f => f.kind === "randare"), tx = offTva(p);
  afterFns.push(() => { $("offPrev").innerHTML = offPrev(p); });
  return `<div class="card"><div class="grid">
   <div class="f"><label for="oT">Titlu lucrare</label><input id="oT" data-p="title" value="${esc(p.title || "")}"></div>
   <div class="f"><label for="oTe">Termen de execuție</label><input id="oTe" data-p="offer.termen" value="${esc(p.offer.termen)}"></div>
   <div class="f"><label for="oD">Data ofertei</label><input type="date" id="oD" data-p="date" value="${esc(p.date)}"></div>
   <div class="f"><label for="oPr">Mesaj promoțional (opțional)</label><input id="oPr" data-p="offer.promo" value="${esc(p.offer.promo || "")}" placeholder="ex. Prețul este același ca în martie!"></div>
   <div class="f"><label for="oN">Notă în specificații</label><input id="oN" data-p="offer.note" value="${esc(p.offer.note || "")}"></div>
   <div class="f chk"><input type="checkbox" id="oSE" data-p="offer.showEl" ${p.offer.showEl ? "checked" : ""}><label for="oSE">Arată prețul pe fiecare element</label></div></div>
   <p class="note">Randările încărcate în Fișiere (tip „randare”) apar automat la finalul ofertei: ${rends.length} atașate.</p>
   <div class="bar"><button class="pri" data-dl="ofertaPdf">Descarcă oferta PDF</button><button data-dl="wa">Text pentru WhatsApp</button><button data-dl="ofertaHtml">Oferta (.html)</button></div></div>
   <div class="card"><h3>Prețuri și TVA în ofertă</h3><div class="grid">
    <div class="f"><label for="oTv">TVA în ofertă</label><select id="oTv" data-p="offer.tvaMode">${TVA_MOD.map(([v, l]) => `<option value="${v}" ${tx.mode === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
    <div class="f"><label for="oTr">Cota TVA (%)</label><input type="number" step="any" id="oTr" data-p="offer.tva" value="${p.offer.tva ?? ""}" placeholder="${S().tva}"></div></div>
    <div id="offPr">${offPrices(p)}</div>
    <div class="bar"><button id="oxAdd">+ Rând în ofertă</button><button id="oPrReset">Revino la prețurile calculate</button><button id="oTxReset">Revino la textele calculate</button></div>
    <p class="note">Un preț scris aici înlocuiește prețul calculat al elementului. Un rând în plus poate fi o dotare (ex. închizătoare cu clanță) sau o reducere, cu valoare negativă. <b>Textele le modifici direct pe ofertă:</b> apeși pe orice text din foaia albă de mai jos și scrii. Un rând golit nu mai apare. PDF-ul, fișierul .html și textul pentru WhatsApp ies cu modificările tale.</p></div>
   <div class="offer" id="offPrev"></div>`;
}
function waText(p) {
  const r = R, s = S(), tx = offTva(p), O = (k, a) => offTxt(p, k, a ?? ""), name = O("catre", (p.clientName || "") + (p.loc ? ", " + p.loc : ""));
  const g1 = r.els.filter(e => e.type !== "racla" && e.type !== "stalpi"), g2 = r.els.filter(e => e.type === "racla" || e.type === "stalpi");
  const it = e => { const i = r.els.indexOf(e); return `* ${e.name}: ${O("ed:" + p.els[i].id, e.dimTxt || "")}${p.offer.showEl ? " – " + nf(tx.show(e.price), 0) + " lei" : ""}`; };
  const extra = (p.offer.extra || []).filter(x => x && (+x.v || (x.t || "").trim()));
  const sp = [["sStr", "Structură", `țeavă rectangulară ${[...new Set(p.els.map(e => e.prof.replace(/x/g, "×")))].join(", ")} mm`], ["sPan", "Panouri", `tablă ${[...new Set(p.els.map(e => matName(e.mat)))].join(", ")}, ${panouTxt(R)}`], ["sFin", "Finisaj", s.culoare || ""]]
    .map(([k, l, a]) => [l, O(k, a)]).filter(x => x[1]);
  const rate = nf(tx.rate, tx.rate % 1 ? 1 : 0), totTxt = tx.mode === "inclus" ? `TOTAL GENERAL: ${nf(tx.total, 0)} LEI (TVA ${rate}% inclus)` : tx.mode === "plus" ? `TOTAL: ${nf(tx.net, 0)} LEI + TVA ${rate}%` : `TOTAL GENERAL: ${nf(tx.net, 0)} LEI`;
  let n = 0;
  return `📄 ${O("hdr", "OFERTĂ DE PREȚ")} ${p.nr} / ${fdate(p.date)}\n${name ? "Către: " + name + "\n" : ""}${p.title ? p.title + "\n" : ""}\n` +
    (g1.length ? `${++n}. PORȚI\n${g1.map(it).join("\n")}\n\n` : "") +
    (g2.length ? `${++n}. ÎMPREJMUIRE GARD\n${g2.map(it).join("\n")}\n\n` : "") +
    (extra.length ? `${++n}. ALTE POZIȚII\n${extra.map(x => `* ${x.t || "Poziție"}${+x.v ? ": " + nf(+x.v * tx.fx, 0).replace(/^-/, "−") + " lei" : ""}`).join("\n")}\n\n` : "") +
    `🛠️ SPECIFICAȚII TEHNICE\n${sp.map(([l, v]) => `* ${l}: ${v}`).join("\n")}${p.offer.note ? "\n* " + p.offer.note : ""}\n\n` +
    `💰 OFERTA FINANCIARĂ\n${O("pk1", "Pachet complet")}${p.montaj.incl ? " – execuție la cheie, cu montaj" : ""}\n${totTxt}\n${p.offer.promo ? p.offer.promo + "\n" : ""}\n${O("plata", s.plata) ? "Plată: " + O("plata", s.plata) + "\n" : ""}Termen: ${p.offer.termen}${O("final", "") ? "\n" + O("final", "") : ""}\n\n${s.firma} · ${s.tel}`;
}
/* ---------- producție ---------- */
function vProd() {
  const p = curP(), done = p.prod.done;
  const all = [...R.pieces.map(x => ({ c: x.code, d: `${x.mat} · ${x.len} mm · ${x.lab} [${x.cut}]` })), ...R.parts.map(q => ({ c: q.code, d: `${matName(q.mat)} · ${q.w}×${q.h} · E${q.el + 1} ${q.nm}` }))];
  const nd = all.filter(x => done[x.c]).length;
  return `<div class="card"><header><h2>Fișă de producție</h2><span class="st">${nd} / ${all.length} piese gata</span></header>
   <div class="bar"><button class="pri" data-dl="fisa">Fișă printabilă (.html)</button>${p.prod.consumed ? `<span class="note">Stocul a fost deja scăzut pentru acest proiect.</span>` : `<button id="consume">Lansează în producție (scade stocul, salvează resturile)</button>`}</div>
   <div class="scroll"><table class="stack"><thead><tr><th>Gata</th><th>Cod</th><th>Piesă</th></tr></thead><tbody>${all.map(x => `<tr><td><input type="checkbox" data-done="${x.c}" ${done[x.c] ? "checked" : ""} aria-label="Gata ${x.c}" style="width:22px;height:22px"></td><td><b>${x.c}</b></td><td>${esc(x.d)}</td></tr>`).join("")}</tbody></table></div></div>`;
}
/* ---------- comandă ---------- */
function orderText(p) {
  const by = {}; const add = (sup, t) => (by[sup] = by[sup] || []).push(t);
  R.tubeLines.filter(t => t.n).forEach(t => add(t.sup, `Țeavă ${t.m.replace(/x/g, "×")} – ${pl(t.n, "bară", "bare")} de ${nf(posV(S().bar, D.settings.bar) / 1000, 1)} m`));
  R.sheetLines.filter(a => !a.stock).forEach(a => add("Stift", `Tablă ${matName(a.m)} ${a.f.id} – ${pl(a.n, "foaie", "foi")}`));
  R.hwLines.filter(x => x.sup !== "—").forEach(x => add(x.sup, `${x.name} – ${x.q} buc`));
  return Object.entries(by).map(([sup, l]) => `Comandă ${sup} – ${S().firma}\nProiect: ${p.clientName || ""} (oferta ${p.nr})\n${l.map(x => "• " + x).join("\n")}`).join("\n\n");
}
function vOrder() {
  const p = curP();
  return `<div class="card"><h2>Comandă către furnizor</h2><div class="bar"><div class="chk"><input type="checkbox" id="cT" data-p="comanda.trimisa" ${p.comanda.trimisa ? "checked" : ""}><label for="cT">Trimisă</label></div><div class="chk"><input type="checkbox" id="cP" data-p="comanda.primita" ${p.comanda.primita ? "checked" : ""}><label for="cP">Primită</label></div></div>
   <textarea id="ordTxt" rows="14">${esc(orderText(p))}</textarea><div class="bar"><button class="pri" id="copyOrd">Copiază pentru WhatsApp</button><button data-dl="comandaTxt">Descarcă (.txt)</button></div>
   <p class="note">Tabla din stoc nu apare în comandă. Produsele fără furnizor (ex. broasca, mânerul) le cumperi separat.</p></div>`;
}
/* ---------- randări ---------- */
function aiPrompt(p) {
  const r = R, s = S(), parts = r.els.map(e => {
    const el = p.els[e.idx];
    if (e.type === "autoportanta") return `a cantilever sliding gate ${Math.round(e.clad)} mm wide × ${Math.round(e.H)} mm high, frame of ${el.prof.replace(/x/g, "×")} mm tube, ${el.np} equal sheet panels with ${el.v} waves each, continuous across panels`;
    if (e.type === "batanta2") return `a double swing gate ${Math.round(e.W)} × ${Math.round(e.H)} mm (two leaves), ${el.prof.replace(/x/g, "×")} mm frame ${G.hasTrav(el) ? `with a horizontal crossbar ${el.ax} mm from the bottom, ${el.vs} waves above and ${el.vj} below` : `without any crossbar, one single sheet panel per leaf with ${el.vs} waves`}, continuous across both leaves`;
    if (e.type === "batanta1") return `a single swing gate ${Math.round(e.W)} × ${Math.round(e.H)} mm ${G.hasTrav(el) ? `with a crossbar ${el.ax} mm from the bottom` : "without any crossbar, one single sheet panel"}`;
    if (e.type === "mica") return `a pedestrian gate ${Math.round(e.W)} × ${Math.round(e.H)} mm ${G.hasTrav(el) ? `with a crossbar ${el.ax} mm from the bottom, ${el.vs} short waves above and ${el.vj} below` : `without any crossbar, one single sheet panel with ${el.vs} short waves`}`;
    if (e.type === "racla") return `${e.q > 1 ? e.q + " fence panels" : "a fence panel"} ${Math.round(e.W)} × ${Math.round(e.H)} mm on a rendered plinth wall between concrete pillars, ${el.prof.replace(/x/g, "×")} mm frame, ${el.v} waves`;
    if (e.type === "stalpi") return `${e.q} fence panels ${Math.round(e.W)} × ${Math.round(e.H)} mm between ${el.stalp.replace(/x/g, "×")} mm steel posts`;
    return e.name;
  });
  return `Edit the FIRST image (real photo of the property). Replace ONLY the existing gates and fence with the exact design shown in the SECOND image (technical front view drawn to scale). Keep everything else identical: house, roof, pillars, plinth, vegetation, road, sky, camera angle and perspective.\n\nDesign to reproduce exactly, from left to right:\n${parts.map((x, i) => `– ${x}.`).join("\n")}\n\nAll infill: ${[...new Set(p.els.map(e => matName(e.mat)))].join(", ")} steel sheet, laser-cut ${p.els.some(e => e.model === "valuri") ? "flowing horizontal wave slots, wider in the middle and tapering to rounded tips, interrupted every ~45 cm by small solid bridges" : "pattern exactly as in the second image"}. Construction details: each sheet sits in the middle of the frame tube depth, held by small welded tabs about every 25 cm, leaving a visible gap of about ${(+S().tab.d || 10) + (+S().tab.gap || 1)} mm between the sheet and the frame all around; the cut-out pattern is interrupted by straight solid steel bridges about 15 mm wide.${p.els.some(e => e.t === "racla") ? " Fence panels are fixed to the masonry pillars with small sliding brackets screwed into the pillars." : ""} Finish: ${/martel/i.test(s.culoare) || /7016/.test(s.culoare) ? "anthracite grey RAL 7016 hammered (martelé) powder coating with a fine silvery texture, not smooth matte, not glossy" : s.culoare + " powder coating"} on frames and sheet. Daylight visible through the cut-outs.\n\nPhotorealistic architectural photo, natural daylight matching the original, realistic shadows and reflections. Do not add text, logos, people or extra objects. Do not change the number of panels or waves or the proportions.`;
}
function vRender() {
  const p = curP();
  return `<div class="card"><h2>Randări AI (Gemini / ChatGPT)</h2><ol style="margin-top:0"><li>Descarcă imaginea de referință (vederea din față la scară).</li><li>În Gemini sau ChatGPT încarcă: întâi <b>poza reală</b> a clientului, apoi <b>imaginea de referință</b>.</li><li>Lipește promptul de mai jos. Dacă se schimbă modelul, scrie: „The number of waves and panel proportions must match the second image exactly. Try again.”</li><li>Încarcă randarea reușită în Fișiere, ca „randare” – apare automat în oferta PDF.</li></ol>
   <div class="bar"><button class="pri" data-dl="refPng">Imagine de referință (.png)</button><button id="copyPr">Copiază promptul</button></div>
   <textarea id="aiPr" rows="16">${esc(aiPrompt(p))}</textarea>
   <h3 style="margin-top:14px">Variante rapide</h3><textarea rows="6">Keep this image exactly the same, but change the time to blue hour in the evening: warm LED lights in the ground behind the fence shine through the laser-cut slots, soft glow on the pillars, house windows lit. Photorealistic, no other changes.</textarea></div>`;
}
/* ---------- fișiere ---------- */
function vFiles() {
  const p = curP();
  return `<div class="card"><h2>Fișiere proiect</h2><div class="grid"><div class="f"><label for="fKind">Tip fișier</label><select id="fKind"><option value="poza">Poză client / loc</option><option value="randare">Randare (apare în ofertă)</option><option value="dxf">DXF model decupaj</option><option value="schita">Schiță / alt document</option></select></div></div>
   <label class="dz" for="fUp" style="display:block;margin-top:10px">Apasă aici sau trage fișiere (poze, DXF, PDF)</label><input type="file" id="fUp" multiple hidden accept="image/*,.dxf,.pdf">
   <div class="files" style="margin-top:14px">${(p.files || []).map(f => { const d = FILES[f.id]; return `<figure>${f.type.startsWith("image/") && d ? `<img src="${d.data}" alt="">` : `<div class="empty" style="height:130px;padding:40px 4px">${esc(f.kind.toUpperCase())}</div>`}<figcaption>${esc(f.name)} · ${esc(f.kind)}${f.kind === "dxf" ? ` · ${(SHAPES[f.id] || []).length} contururi` : ""}</figcaption><div class="bar"><select class="in" data-fk="${f.id}" aria-label="Tip">${["poza", "randare", "dxf", "schita"].map(k => `<option ${k === f.kind ? "selected" : ""}>${k}</option>`).join("")}</select><button class="sm del" data-frm="${f.id}">Șterge</button></div></figure>`; }).join("") || `<div class="empty">Niciun fișier încă.</div>`}</div></div>
   <p class="note">DXF-ul de model trebuie să conțină contururile decupajelor ca linii închise (polilinii, arce, cercuri). Dacă are și conturul panoului, aplicația îl ignoră automat. Din poze, modelul DXF îl desenezi tu sau mi-l ceri în Claude.</p>`;
}
/* ---------- contract ---------- */
function vContract() { const p = curP(); return `<div class="card"><h2>Contract și proces-verbal</h2><p class="note">Rubrică pregătită pentru versiunea următoare. Până atunci poți ține aici notițe despre condițiile stabilite cu clientul.</p><textarea data-p="contract.note" rows="10">${esc(p.contract.note || "")}</textarea></div>`; }

/* ---------- proiecte ---------- */
function vProjects() {
  const list = [...ST.projects].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return `<div class="card"><header><h2>Proiecte</h2><div class="bar" style="margin:0"><button class="pri" id="newP">+ Proiect nou</button><button id="sampleP">Exemplu: comanda cu valuri</button></div></header>
   ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Nr.</th><th>Client</th><th>Lucrare</th><th>Data</th><th>Status</th><th class="n">Total</th><th></th></tr></thead><tbody>${list.map(p => `<tr><td>${esc(p.nr)}</td><td>${esc(p.clientName || "")}</td><td>${esc(p.title || "")} · ${p.els.length} elemente</td><td>${fdate(p.date)}</td><td><span class="st">${esc(p.status)}</span>${p.comanda && p.comanda.trimisa && !p.comanda.primita ? ` <span class="st">așteaptă furnizor</span>` : ""}</td><td class="n">${p.lastPrice ? lei(p.lastPrice) : "–"}</td><td><div class="bar" style="margin:0"><button class="sm pri" data-open="${p.id}">Deschide</button><button class="sm" data-pdup="${p.id}">Duplică</button><button class="sm del" data-prm="${p.id}">Șterge</button></div></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Niciun proiect. Creează unul nou sau încarcă exemplul.</div>`}</div>`;
}
function newProject(sample) {
  const p = sample ? sampleProject() : { ...sampleProject(), els: [], clientName: "", title: "Gard și porți metalice" };
  if (!(+S().nextOffer > 0)) S().nextOffer = Math.max(1, ...ST.projects.map(x => +x.nr || 0)) + 1;
  p.nr = S().nextOffer++; ST.projects.push(p); ST.cur = p.id; save(); go("configurator");
}
/* ---------- clienți ---------- */
function vClients() {
  return `<div class="card"><header><h2>Clienți</h2><button class="pri" id="newCl">+ Client nou</button></header>
   ${ST.clients.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Nume</th><th>Telefon</th><th>Adresă</th><th>CUI</th><th>Email</th><th>Proiecte</th><th></th></tr></thead><tbody>${ST.clients.map((c, i) => `<tr>${["name", "tel", "adr", "cui", "email"].map(k => `<td><input class="in" data-cl="${i}~${k}" value="${esc(c[k] || "")}" aria-label="${k}"></td>`).join("")}<td>${ST.projects.filter(p => p.clientId === c.id || p.clientName === c.name).length}</td><td><button class="sm del" data-clrm="${i}">Șterge</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Niciun client încă. Clienții se adaugă și automat când scrii un nume nou într-un proiect.</div>`}</div>`;
}
/* ---------- catalog ---------- */
let CATTAB = "teava";
function vCatalog() {
  const c = C(), tabs = [["teava", "Țeavă"], ["tabla", "Tablă și stoc foi"], ["feronerie", "Feronerie"], ["resturi", "Resturi țeavă"], ["import", "Import proformă PDF"]];
  let h = `<div class="bar">${tabs.map(([k, n]) => `<button class="${CATTAB === k ? "pri" : ""}" data-ct="${k}">${n}</button>`).join("")}</div>`;
  if (CATTAB === "teava") h += `<div class="card"><h3>Țeavă – preț pe bară de ${S().bar / 1000} m, cu TVA</h3><div class="scroll"><table class="stack"><thead><tr><th>Profil</th><th class="n">kg/m</th><th>Preț/bară</th><th class="n">Baduc (referință)</th><th>Furnizor</th><th>Sursa prețului</th></tr></thead><tbody>${Object.entries(c.tubes).sort(([a], [b]) => { const x = a.split("x").map(Number), y = b.split("x").map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }).map(([k, t]) => `<tr><td>${k}</td><td class="n">${nf(G.kgmK(k), 2)}</td><td><input class="in" type="number" step="any" data-c="tubes~${k}~price" value="${t.price}" style="max-width:120px"></td><td class="n">${t.ref && t.ref.Baduc ? `<span style="color:${t.ref.Baduc < t.price - 0.5 ? "#2e9e5b" : t.ref.Baduc > t.price + 0.5 ? "#c0392b" : "inherit"}">${lei(t.ref.Baduc)}</span>` : "–"}</td><td><input class="in" data-c="tubes~${k}~supplier" value="${esc(t.supplier || "")}" style="max-width:130px"></td><td class="note">${esc(t.src || "")}</td></tr>`).join("")}</tbody></table></div>
   <div class="bar"><input class="in" id="ntK" placeholder="ex. 90x90x3" style="max-width:160px"><button id="ntAdd">Adaugă profil</button></div></div>`;
  if (CATTAB === "tabla") h += `<div class="card"><h3>Materiale tablă (preț pe kg, cu TVA)</h3><div class="scroll"><table class="stack"><thead><tr><th>Grosime</th><th>Calitate</th><th>lei/kg</th>${c.formats.map(f => `<th>Foaie ${f.id}</th><th>Stoc ${f.id}</th>`).join("")}</tr></thead><tbody>${c.mats.map((m, i) => `<tr><td>${m.t} mm</td><td><input class="in" data-c="mats~${i}~grade" value="${esc(m.grade)}"></td><td><input class="in" type="number" step="any" data-c="mats~${i}~leiKg" value="${m.leiKg}" style="max-width:90px"></td>${c.formats.map(f => `<td class="n">${lei(f.w * f.h / 1e6 * m.t * 7.85 * m.leiKg)}</td><td><input class="in" type="number" data-c="stock~sheets~${m.id}|${f.id}" value="${c.stock.sheets[m.id + "|" + f.id] || 0}" style="max-width:70px"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
   <div class="bar"><input class="in" id="nmT" type="number" step="any" placeholder="grosime mm" style="max-width:120px"><input class="in" id="nmG" placeholder="calitate, ex. S235" style="max-width:180px"><button id="nmAdd">Adaugă material</button></div></div>`;
  if (CATTAB === "feronerie") h += `<div class="card"><h3>Feronerie și accesorii (cu TVA)</h3><div class="scroll"><table class="stack"><thead><tr><th>Cod</th><th>Categorie</th><th>Denumire</th><th>Preț</th><th>Furnizor</th><th>Sursa</th><th></th></tr></thead><tbody>${c.hw.map((x, i) => `<tr><td>${esc(x.id)}</td><td><input class="in" data-c="hw~${i}~cat" value="${esc(x.cat)}" style="max-width:110px"></td><td><input class="in" data-c="hw~${i}~name" value="${esc(x.name)}"></td><td><input class="in" type="number" step="any" data-c="hw~${i}~price" value="${x.price}" style="max-width:100px"></td><td><input class="in" data-c="hw~${i}~supplier" value="${esc(x.supplier || "")}" style="max-width:110px"></td><td class="note">${esc(x.src || "")}</td><td><button class="sm del" data-hwrm="${i}">×</button></td></tr>`).join("")}</tbody></table></div>
   <div class="grid" style="margin-top:10px"><input class="in" id="nhId" placeholder="Cod (ex. 25-320)"><select class="in" id="nhCat">${["balama", "pivot", "kit", "sina", "opritor", "ghidaj", "opritorCentral", "broasca", "maner", "ancora", "capac", "surub", "altele"].map(x => `<option>${x}</option>`).join("")}</select><input class="in" id="nhName" placeholder="Denumire"><input class="in" id="nhPr" type="number" step="any" placeholder="Preț cu TVA"><button id="nhAdd">Adaugă produs</button></div>
   <p class="note">Categoriile balama, pivot, kit, sina, opritor, ghidaj, broasca, maner, capac apar automat în listele din configurator.</p></div>`;
  if (CATTAB === "resturi") h += `<div class="card"><h3>Resturi de țeavă în stoc (peste ${S().offcutMin} mm)</h3>${c.stock.offcuts.length ? `<table class="stack"><thead><tr><th>Profil</th><th class="n">Lungime</th><th>Din proiectul</th><th></th></tr></thead><tbody>${c.stock.offcuts.map((o, i) => `<tr><td>${o.mat}</td><td class="n">${o.len} mm</td><td>${esc(o.src || "")}</td><td><button class="sm del" data-ocrm="${i}">Folosit / șterge</button></td></tr>`).join("")}</tbody></table>` : `<div class="empty">Niciun rest. Resturile se adaugă automat când lansezi un proiect în producție.</div>`}
   <div class="bar"><select class="in" id="ocM" style="max-width:160px">${Object.keys(c.tubes).map(k => `<option>${k}</option>`).join("")}</select><input class="in" id="ocL" type="number" placeholder="lungime mm" style="max-width:140px"><button id="ocAdd">Adaugă rest</button></div></div>`;
  if (CATTAB === "import") h += `<div class="card"><h3>Import proformă / factură PDF</h3><p class="note">Merge cu proformele Stift (țeavă TL, tablă TBN, coduri 25-xxx). Prețurile din document sunt considerate fără TVA dacă documentul are coloană de TVA – aplicația adaugă TVA-ul.</p>
   <label class="dz" for="pdfUp" style="display:block">Alege fișierul PDF</label><input type="file" id="pdfUp" accept=".pdf" hidden><div id="impOut"></div></div>`;
  return h;
}
/* ---------- setări ---------- */
function vSettings() {
  const s = S(), num = (pth, lab, val, u = "") => `<div class="f"><label>${lab}${u ? " (" + u + ")" : ""}<input type="number" step="any" data-s="${pth}" value="${esc(val)}"></label></div>`, txt = (pth, lab, val) => `<div class="f"><label>${lab}<input data-s="${pth}" value="${esc(val)}"></label></div>`; TVA_OK = +s.tva;
  return `<div class="card"><h3>Firma (apare pe ofertă)</h3><div class="grid">${txt("firma", "Nume comercial", s.firma)}${txt("tel", "Telefon", s.tel)}${txt("email", "Email", s.email)}${txt("site", "Site", s.site)}${txt("adresa", "Adresă", s.adresa)}${txt("certificari", "Certificări", s.certificari)}${txt("plata", "Condiții de plată", s.plata)}${txt("culoare", "Finisaj implicit", s.culoare)}${num("valab", "Valabilitate ofertă", s.valab, "zile")}${num("nextOffer", "Următorul nr. de ofertă", s.nextOffer)}${num("tva", "TVA", s.tva, "%")}</div>
   <div class="bar"><label class="btn" for="logoUp">Încarcă logo (PNG/SVG)</label><input type="file" id="logoUp" accept="image/*" hidden>${s.logo ? `<img src="${s.logo}" alt="logo" style="max-height:44px"><button class="sm del" id="logoRm">Scoate logo</button>` : `<img src="${LOGO_DEF}" alt="logo implicit" style="max-height:44px"><span class="note">Logo-ul METCON e pus implicit. Încarcă altul doar dacă vrei să-l schimbi.</span>`}</div></div>
   <div class="card"><h3>Prețuri și adaos</h3><div class="grid"><div class="f"><label>Mod implicit<select data-s="pricing~mode"><option value="adaos" ${s.pricing.mode === "adaos" ? "selected" : ""}>cost + adaos</option><option value="m2" ${s.pricing.mode === "m2" ? "selected" : ""}>preț pe m²</option></select></label></div>${num("pricing~adaos", "Adaos", s.pricing.adaos, "%")}${Object.keys(T).map(k => num("pricing~m2~" + k, "lei/m² – " + T[k].name, s.pricing.m2[k] || 700)).join("")}</div></div>
   <div class="card"><h3>Costuri de execuție</h3><div class="grid">${num("cost~omZi", "Cost om/zi", s.cost.omZi, "lei")}${num("cost~vopsireM2", "Vopsire", s.cost.vopsireM2, "lei/m²")}${num("cost~laserM", "Laser", s.cost.laserM, "lei/m tăiere")}${num("cost~consumKg", "Consumabile", s.cost.consumKg, "lei/kg oțel")}${num("cost~transport", "Transport implicit", s.cost.transport, "lei")}${num("montaj~oameni", "Echipa de montaj", s.montaj.oameni, "oameni")}${num("montaj~zilePerEl", "Montaj", s.montaj.zilePerEl, "zile/element")}
   <div class="f chk"><input type="checkbox" id="sic" data-s="cost~stocInCost" ${s.cost.stocInCost ? "checked" : ""}><label for="sic">Calculează și valoarea materialului din stoc</label></div></div>
   <h3 style="margin-top:12px">Manoperă implicită pe tip (învățată din proiectele montate)</h3><div class="grid">${Object.keys(T).map(k => num(`learn~${k}~0`, T[k].name + " – oameni", (s.learn[k] || [2, 1])[0]) + num(`learn~${k}~1`, T[k].name + " – zile", (s.learn[k] || [2, 1])[1])).join("")}</div></div>
   <div class="card"><h3>Reguli de fabricație</h3><div class="grid">${num("kerf", "Tăietură țeavă", s.kerf, "mm")}${num("bar", "Lungime bară", s.bar, "mm")}${num("offcutMin", "Rest minim păstrat", s.offcutMin, "mm")}${num("spacing", "Distanță piese pe foaie", s.spacing, "mm")}
   ${num("tab~d", "Urechi – adâncime", s.tab.d, "mm")}${num("tab~l", "Urechi – lungime", s.tab.l, "mm")}${num("tab~first", "Prima ureche de la colț", s.tab.first, "mm")}${num("tab~step", "Pas urechi", s.tab.step, "mm")}${num("tab~gap", "Joc tablă–țeavă", s.tab.gap, "mm")}
   ${num("wave~edge", "Decupaj – distanță de la margine", s.wave.edge, "mm")}${num("wave~bridge", "Punte", s.wave.bridge, "mm")}${num("wave~seg", "Distanță între punți", s.wave.seg, "mm")}${num("wave~wmin", "Fantă val – capete", s.wave.wmin, "mm")}${num("wave~wmax", "Fantă val – mijloc", s.wave.wmax, "mm")}${num("wave~wmaxSmall", "Fantă val – poarta mică", s.wave.wmaxSmall, "mm")}
   ${num("fante~w", "Fante drepte – lățime", s.fante.w, "mm")}${num("fante~pitch", "Fante – distanță între rânduri", s.fante.pitch, "mm")}${num("fante~lmin", "Fante – lungime min", s.fante.lmin, "mm")}${num("fante~lmax", "Fante – lungime max", s.fante.lmax, "mm")}
   ${num("prindere~w", "Plăcuță prindere – lățime", s.prindere.w, "mm")}${num("prindere~h", "Plăcuță prindere – înălțime", s.prindere.h, "mm")}${num("prindere~t", "Plăcuță prindere – grosime", s.prindere.t, "mm")}${num("prindere~hole", "Gaură diblu", s.prindere.hole, "mm")}${num("prindere~len", "Țevi prindere – lungime", s.prindere.len, "mm")}${num("prindere~sudura", "Cordon sudură în țeavă", s.prindere.sudura ?? 1, "mm")}${num("prindere~supr", "Suprapunere minimă țevi", s.prindere.supr ?? 10, "mm")}${num("prindere~fromEdge", "Prinderi de la capete", s.prindere.fromEdge, "mm")}
   ${Object.keys(s.ancPer).map(k => num("ancPer~" + k, "Ancore / " + k, s.ancPer[k], "buc")).join("")}</div></div>
   <div class="card"><h3>Backup</h3><p class="note">Datele stau în acest telefon/calculator. Fă periodic un backup și păstrează-l (ex. pe Google Drive).</p><div class="bar"><button class="pri" data-dl="backup">Descarcă backup complet (.json)</button><label class="btn" for="bkUp">Restaurează din backup</label><input type="file" id="bkUp" accept=".json" hidden><button class="del" id="resetSet">Readu setările implicite</button></div>
   <h3 style="margin-top:12px">Versiune</h3><div class="bar"><span>Versiunea instalată: <b>${esc(window.MC_VERSION || "")}</b></span><button id="updChk">Verifică actualizări</button></div>
   <h3 style="margin-top:12px">Dubluri</h3><p class="note">Șterge proiectele identice (același număr, client și aceleași elemente) și clienții cu același nume, păstrând câte unul.</p><div class="bar"><button id="dedupe">Curăță dublurile</button></div></div>`;
}

/* ---------- galerie modele ---------- */
const modelSrc = m => (FILES[m.photoId] || {}).data || m.img || "";
// schimbarea sursei modelului: DXF propriu → model „dxf”; generat → nu mai poate rămâne pe DXF; galerie → se alege modelul
function setSrc(el, src) {
  if (src === "DXF propriu") { el.model = "dxf"; el.lib = null; }
  else if (src === "generat de aplicație") { el.lib = null; if (!["valuri", "fante", "plin"].includes(el.model)) el.model = "valuri"; saveGen(el); }
  else if (!el.lib) el.model = el.model === "dxf" && !el.dxf ? "valuri" : el.model;
}
// modelele generate intră singure în galerie (decizie Alex, 28.12.2026); la reglaje succesive pe același element
// rămâne doar ultima variantă, dacă cea de dinainte nu e folosită nicăieri
const GEN_K = ["model", "v", "vs", "vj", "A", "fw", "fp", "flmin", "flmax"];
function genName(par) {
  if (par.model === "fante") return `Fante rotunjite ${par.fw}×${par.flmin}–${par.flmax}, pas ${par.fp}`;
  const v = par.v ?? par.vs; return `Valuri ${v}${par.vj ? " + " + par.vj + " jos" : ""}, amplitudine ${par.A}`;
}
function genPreview(par) {
  try {
    const s = S(), q = { nm: "previz", bx: 0, by: 0, w: 1000, h: 700, model: par.model, nw: +(par.v ?? par.vs) || 0, A: +par.A || 0, lam: 1800, ph: .55,
      fan: par.model === "fante" ? { w: +par.fw, pitch: +par.fp, lmin: +par.flmin, lmax: +par.flmax } : undefined };
    const sl = G.patternFor(q, s, { shapes: () => [] }, { x0: 0, y0: 0, x1: 1000, y1: 700 });
    const d = sl.map(pl => "M" + pl.map(([x, y]) => `${Math.round(x)},${Math.round(700 - y)}`).join("L") + "Z").join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 1040 740"><rect x="0" y="0" width="1000" height="700" fill="#5b6066"/><path d="${d}" fill="#fff"/></svg>`;
    return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
  } catch (err) { console.error(err); return ""; }
}
function saveGen(el) {
  if (!el || G.srcOf(el) !== "generat de aplicație" || !["valuri", "fante"].includes(el.model)) return;
  const par = { model: el.model }, has = k => T[el.t].f.some(x => x[0] === k);
  const keys = el.model === "fante" ? ["fw", "fp", "flmin", "flmax"] : ["v", "vs", "vj", "A"];
  for (const k of keys) if (has(k) && G.fieldOn(el, k)) { const v = +el[k]; if (!(v >= (k === "vj" ? 0 : 1))) return; par[k] = v; }
  if (!ST.models) ST.models = [];
  const sig = JSON.stringify(par), used = id => ST.projects.some(p => p.els.some(x => x.lib === id));
  let m = ST.models.find(x => x.gen && x.sig === sig);
  const prev = el.genId && ST.models.find(x => x.id === el.genId && x.gen);
  if (prev && prev !== m && prev.auto && !used(prev.id)) { if (m) ST.models.splice(ST.models.indexOf(prev), 1); else { Object.assign(prev, { sig, par, name: genName(par), model: par.model, v: par.v ?? par.vs, img: genPreview(par) }); m = prev; } }
  if (!m) { m = { id: uid(), gen: true, auto: true, sig, par, name: genName(par), cat: "gard și porți", model: par.model, v: par.v ?? par.vs, img: genPreview(par) }; ST.models.push(m); }
  el.genId = m.id; save();
}
function applyModel(e2, m) { e2.lib = m ? m.id : null; if (!m) return; e2.src = "galerie";
  if (m.par) { const has = k => T[e2.t].f.some(x => x[0] === k); for (const [k, v] of Object.entries(m.par)) { if (has(k)) e2[k] = v; else if (k === "v" && has("vs")) e2.vs = v; else if (k === "vs" && has("v")) e2.v = v; } return; }
  if (m.dxfId) { e2.model = "dxf"; e2.dxf = m.dxfId; if (!e2.dxfFit) e2.dxfFit = "umple"; getFile(m.dxfId).then(() => { parseDxfFile(m.dxfId); softUpdate(); }); } else e2.model = m.model; if (m.v && "v" in e2) e2.v = m.v; if (m.v && "vs" in e2) e2.vs = m.v; }
async function mergeLibrary() {
  try { const j = await (await fetch("modele/index.json")).json(), rm = new Set(ST.libRemoved || []);
    for (const L of j.models) { if (rm.has(L.id) || ST.models.some(m => m.id === L.id)) continue; ST.models.push({ id: L.id, std: true, nr: L.nr, name: L.name, cat: "gard și porți", model: "dxf", photoId: "lib:" + L.photo, dxfId: "lib:" + L.shapes }); }
    ST.models.sort((a, b) => (a.std ? a.nr : 1000) - (b.std ? b.nr : 1000));
  } catch (e) {}
}
function openPicker(i) {
  const e = curP().els[i];
  $("dlgBody").innerHTML = `<h3>Alege modelul</h3><div class="pickgrid">${ST.models.map(m => `<button class="pk${e.lib === m.id ? " on" : ""}" data-pickm="${i}~${m.id}"><img loading="lazy" src="${modelSrc(m)}" alt=""><span>${esc(m.name)}</span></button>`).join("")}</div>`;
  $("dlg").showModal();
}
function modelImgs(p) { const ids = [...new Set(p.els.map(e => e.lib).filter(Boolean))]; return ids.map(id => ST.models.find(m => m.id === id)).filter(Boolean).map(m => ({ name: m.name, src: modelSrc(m) })).filter(m => m.src); }
function vModels() {
  const ms = ST.models || [];
  return `<div class="card"><h2>Galerie modele</h2><p class="note">Modelele apar în configurator la „Model din galerie”. Dacă un model are DXF, decupajul se taie exact după DXF; poza apare în ofertă.</p>
   <div class="grid"><div class="f"><label for="mdName">Nume model</label><input id="mdName" placeholder="ex. Valuri 3 rânduri"></div>
   <div class="f"><label for="mdCat">Pentru</label><select id="mdCat"><option>gard și porți</option><option>porți</option><option>gard</option><option>balustradă</option></select></div>
   <div class="f"><label for="mdType">Decupaj (dacă nu are DXF)</label><select id="mdType"><option value="valuri">valuri</option><option value="fante">fante cu capete rotunde</option><option value="plin">tablă plină</option></select></div>
   <div class="f"><label for="mdV">Număr valuri / rânduri</label><input id="mdV" type="number" value="3"></div>
   <div class="f"><label for="mdPh">Poză</label><input id="mdPh" type="file" accept="image/*" multiple></div>
   <div class="f"><label for="mdDxf">DXF decupaj (opțional)</label><input id="mdDxf" type="file" accept=".dxf"></div></div>
   <div class="bar"><button class="pri" id="mdAdd">Adaugă model</button><span class="note">Dacă alegi mai multe poze fără nume, se creează câte un model pentru fiecare poză.</span>${(ST.libRemoved || []).length ? `<button id="mdStd">Readaugă modelele standard șterse</button>` : ""}</div></div>
   <div class="files">${ms.map((m, i) => { const ph = modelSrc(m); return `<figure>${ph ? `<img loading="lazy" src="${ph}" alt="">` : `<div class="empty" style="height:130px">fără poză</div>`}
    <figcaption><input class="in" data-mod="${i}~name" value="${esc(m.name)}" aria-label="Nume model"> ${esc(m.cat || "")} · ${m.dxfId ? `${m.std ? "model standard" : "DXF (" + ((SHAPES[m.dxfId] || []).length) + " contururi)"}` : m.gen ? "generat de aplicație" : esc(SEL_LBL[m.model] || m.model) + (m.v ? " · " + m.v : "")}</figcaption>
    <div class="bar"><button class="sm del" data-mdrm="${i}">Șterge</button></div></figure>`; }).join("") || `<div class="empty">Niciun model încă.</div>`}</div>`;
}
async function addModel() {
  const name = $("mdName").value.trim(), phs = [...$("mdPh").files], dx = $("mdDxf").files[0];
  if (!phs.length && !dx) return toast("Alege cel puțin o poză sau un DXF");
  const put = async rec => { const id = uid(); FILES[id] = rec; await DB.set("files", id, rec); if (window.MC_SYNC) window.MC_SYNC.pushFile(id, rec); return id; };
  let dxfId = null; if (dx) { dxfId = await put({ text: await dx.text(), data: "" }); parseDxfFile(dxfId); }
  const base = { cat: $("mdCat").value, model: $("mdType").value, v: +$("mdV").value || 3 };
  const list = phs.length ? phs : [null];
  for (const [k, f] of list.entries()) {
    let photoId = null; if (f) { const raw = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); }); photoId = await put({ data: await shrink(raw, 1400) }); }
    ST.models.push({ id: uid(), name: name ? (list.length > 1 ? `${name} ${k + 1}` : name) : (f ? f.name.replace(/\.[^.]+$/, "") : "Model"), ...base, photoId, dxfId });
  }
  save(); render(); toast(list.length + " model(e) adăugate");
}

/* ================= EXPORTURI ================= */
const slug = s => (s || "proiect").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "proiect";
let DL = null; const inClaude = !!window.claude;
if (inClaude) window.claude.use("downloads").then(d => DL = d).catch(() => {});
async function saveFile(name, data) {
  if (window.MC_PLATFORM && window.MC_PLATFORM.save) { try { await window.MC_PLATFORM.save(name, data); } catch (e) { toast("Nu s-a salvat: " + (e && e.message || e)); } return; }
  if (DL) { try { await DL.save({ filename: name, data }); toast("Salvat: " + name); } catch (e) { toast(e && e.code === "rejected_extension" ? "Formatul nu e permis aici – folosește pachetul .zip" : e && e.code === "declined" ? "Descărcare anulată" : "Nu s-a salvat (" + (e && e.code || "eroare") + ")"); } return; }
  if (inClaude) { toast("Descărcarea nu e disponibilă în această vizualizare"); return; }
  const b = data instanceof Blob ? data : new Blob([data]), a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const mv = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
function dxfParts() { const E = []; let x = 0; const seen = new Set();
  for (const q of R.parts) { const k = `${q.mat}|${q.nm.replace(/ \(\d+\/\d+\)$/, "")}|${q.w}x${q.h}`; if (seen.has(k)) continue; seen.add(k); const n = R.parts.filter(z => `${z.mat}|${z.nm.replace(/ \(\d+\/\d+\)$/, "")}|${z.w}x${z.h}` === k).length;
    E.push({ t: "p", l: "TAIERE_CONTUR", c: 7, pts: mv(q.out, x, 0) }); q.sl.forEach(s => E.push({ t: "p", l: "TAIERE_DECUPAJ", c: 1, pts: mv(s, x, 0) }));
    E.push({ t: "t", l: "TEXT", x, y: -60, h: 30, s: `${q.code} E${q.el + 1} ${q.nm} ${q.w}x${q.h} ${matName(q.mat)} - ${n} buc` }); x += q.w + 200; }
  return G.dxfWrite(E); }
function dxfSheets() { const E = [], sp = S().spacing; let oy = 0;
  for (const m in R.nests) R.nests[m].sheets.forEach((sh, i) => { const W = sh.f.h, H = sh.f.w; E.push({ t: "p", l: "FOAIE", c: 8, pts: [[0, oy], [W, oy], [W, oy + H], [0, oy + H]] }, { t: "t", l: "TEXT", x: 0, y: oy + H + 40, h: 50, s: `${matName(m)} - foaia ${i + 1} ${sh.f.id}${sh.stock ? " stoc" : ""}` });
    for (const it of sh.items) { const q = it.p, tr = ([x, y]) => it.rot ? [it.y + sp + y, oy + it.x + sp + (q.w - x)] : [it.y + sp + x, oy + it.x + sp + y]; E.push({ t: "p", l: "TAIERE_CONTUR", c: 7, pts: q.out.map(tr) }); q.sl.forEach(s => E.push({ t: "p", l: "TAIERE_DECUPAJ", c: 1, pts: s.map(tr) })); }
    oy += H + 300; });
  return G.dxfWrite(E); }
function dxfAssembly() { const E = []; let x = 0;
  R.els.forEach((e, i) => { const yb = e.yb || 0; for (const [rx, ry, rw, rh] of e.rects) E.push({ t: "p", l: "TEAVA", c: 5, pts: [[x + rx, yb + ry], [x + rx + rw, yb + ry], [x + rx + rw, yb + ry + rh], [x + rx, yb + ry + rh]] });
    if (e.diag) E.push({ t: "p", l: "TEAVA", c: 5, open: true, pts: [[x + e.diag[0][0], yb + e.diag[0][1]], [x + e.diag[1][0], yb + e.diag[1][1]]] });
    e.panels.filter(q => !q.copy).forEach(q => { E.push({ t: "p", l: "TAIERE_CONTUR", c: 7, pts: mv(q.out, x + q.bx, yb + q.by) }); q.sl.forEach(s => E.push({ t: "p", l: "TAIERE_DECUPAJ", c: 1, pts: mv(s, x + q.bx, yb + q.by) })); });
    E.push({ t: "t", l: "TEXT", x, y: -150, h: 60, s: `${i + 1}. ${e.name} ${Math.round(e.W)}x${Math.round(e.H)}` }); x += e.W + 700; });
  return G.dxfWrite(E); }
const csv = rows => "﻿" + rows.map(l => l.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
function csvCuts() { const r = [["Cod", "Profil", "Bara", "Lungime mm", "Reper", "Capete"]];
  for (const m in R.cuts) { const c = R.cuts[m]; c.used.forEach(b => b.p.forEach(x => r.push([x.code, m, "rest " + b.len, x.len, x.lab, x.cut]))); c.bars.forEach((b, i) => b.p.forEach(x => r.push([x.code, m, i + 1, x.len, x.lab, x.cut]))); }
  r.push([]); r.push(["Cod", "Piesa laser", "Material", "Latime", "Inaltime", "Decupaje"]); R.parts.forEach(q => r.push([q.code, `E${q.el + 1} ${q.nm}`, matName(q.mat), q.w, q.h, q.sl.length])); return csv(r); }
function csvDeviz() { const tv = 1 + S().tva / 100, r = [["Pozitie", "Fara TVA", "Cu TVA"]]; R.lines.forEach(l => r.push([l[0], (l[1] / tv).toFixed(2), l[1].toFixed(2)])); r.push(["Cost total", (R.cost / tv).toFixed(2), R.cost.toFixed(2)], ["Pret client", (R.price / tv).toFixed(2), R.price.toFixed(2)], ["Profit", (R.profit / tv).toFixed(2), R.profit.toFixed(2)]); return csv(r); }
const docWrap = (t, body) => `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t)}</title><link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Barlow+Condensed:wght@700&display=swap" rel="stylesheet"><style>body{font-family:Barlow,Arial,sans-serif;max-width:900px;margin:20px auto;padding:0 16px;color:#1d2124}table{width:100%;border-collapse:collapse;font-size:14px}td,th{border-bottom:1px solid #ccc;padding:5px;text-align:left}h1,h2{font-family:'Barlow Condensed',Arial}.n{text-align:right}@media print{button{display:none}}</style></head><body>${body}</body></html>`;
function fisaHTML(p) {
  const pc = m => R.cuts[m], rows = [];
  for (const m in R.cuts) { const c = pc(m); c.used.forEach(b => rows.push(`<tr><td>${m}</td><td>rest ${b.len}</td><td>${b.p.map(x => `☐ <b>${x.code}</b> ${x.len} mm – ${esc(x.lab)} [${x.cut}]`).join("<br>")}</td><td class="n">${b.free}</td></tr>`)); c.bars.forEach((b, i) => rows.push(`<tr><td>${m}</td><td>bara ${i + 1}</td><td>${b.p.map(x => `☐ <b>${x.code}</b> ${x.len} mm – ${esc(x.lab)} [${x.cut}]`).join("<br>")}</td><td class="n">${b.free}</td></tr>`)); }
  return docWrap(`Fisa productie ${p.nr}`, `<h1>Fișă de producție – oferta ${esc(p.nr)} · ${esc(p.clientName || "")}</h1><p>Tăietură ${S().kerf} mm · colțuri 45° cu lungimi exterioare · resturi peste ${S().offcutMin} mm se păstrează</p><h2>Debitare țeavă</h2><table><tr><th>Profil</th><th>Bara</th><th>Piese</th><th class="n">Rest</th></tr>${rows.join("")}</table>
  <h2>Laser</h2><table><tr><th>Cod</th><th>Piesă</th><th>Material</th><th class="n">Gabarit</th></tr>${R.parts.map(q => `<tr><td>☐ <b>${q.code}</b></td><td>E${q.el + 1} ${esc(q.nm)}</td><td>${esc(matName(q.mat))}</td><td class="n">${q.w}×${q.h}</td></tr>`).join("")}</table>
  <h2>Verificare diagonale la asamblare</h2><p>Exterior, colț la colț. Colțurile se prind în puncte, se verifică diagonalele (diferență maximă 2 mm), apoi se sudează în cruce.</p><table><tr><th>Element</th><th>Ramă</th><th class="n">Exterior</th><th class="n">Diagonală</th><th>D1 / D2 măsurat</th></tr>${R.els.flatMap((e, i) => (e.diags || []).map(d => `<tr><td>E${i + 1} ${esc(e.name)}</td><td>${esc(d.nm)}${d.q > 1 ? " ×" + d.q : ""}</td><td class="n">${d.w}×${d.h}</td><td class="n"><b>${d.d}</b> mm</td><td>☐ ____ / ____</td></tr>`)).join("")}</table>
  <h2>Feronerie</h2><table>${R.hwLines.map(x => `<tr><td>☐ ${esc(x.name)}</td><td class="n">${x.q} buc</td></tr>`).join("")}</table><div style="margin-top:20px">${frontSVG(R, { print: true })}</div>`);
}
function devizHTML(p) { const tv = 1 + S().tva / 100; return docWrap(`Deviz ${p.nr}`, `<h1>Deviz intern – oferta ${esc(p.nr)} · ${esc(p.clientName || "")}</h1><table><tr><th>Poziție</th><th class="n">Fără TVA</th><th class="n">Cu TVA</th></tr>${R.lines.map(l => `<tr><td>${esc(l[0])}</td><td class="n">${lei(l[1] / tv)}</td><td class="n">${lei(l[1])}</td></tr>`).join("")}<tr><th>Cost total</th><th class="n">${lei(R.cost / tv)}</th><th class="n">${lei(R.cost)}</th></tr><tr><th>Preț client</th><th class="n">${lei(R.price / tv)}</th><th class="n">${lei(R.price)}</th></tr><tr><th>Profit</th><th class="n">${lei(R.profit / tv)}</th><th class="n">${lei(R.profit)}</th></tr></table>
 <h2>Materiale</h2><table>${R.tubeLines.map(t => `<tr><td>Țeavă ${t.m}</td><td class="n">${pl(t.n, "bară", "bare")}</td><td class="n">${lei(t.val)}</td></tr>`).join("")}${R.sheetLines.map(a => `<tr><td>${esc(matName(a.m))} ${a.f.id}${a.stock ? " (stoc)" : ""}</td><td class="n">${pl(a.n, "foaie", "foi")}</td><td class="n">${lei(a.val)}</td></tr>`).join("")}${R.hwLines.map(x => `<tr><td>${esc(x.name)}</td><td class="n">${x.q} buc</td><td class="n">${lei(x.val)}</td></tr>`).join("")}</table>`); }
function svgToPng(svg, w) { return new Promise(res => { const img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); img.onload = () => { const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), ar = vb ? vb[2] / vb[1] : .3, c = document.createElement("canvas"); c.width = w; c.height = Math.round(w * ar); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL("image/png")); }; img.onerror = () => res(""); img.src = url; }); }
async function offerPdf(p) {
  if (!window.html2canvas || !window.jspdf) { toast("Se încarcă modulul PDF – încearcă din nou în câteva secunde"); return; }
  toast("Se generează PDF-ul…");
  const front = await svgToPng(frontSVG(R, { print: true }), 1600), renders = (p.files || []).filter(f => f.kind === "randare").map(f => (FILES[f.id] || {}).data).filter(Boolean);
  const logo = await new Promise(res => { const im = new Image(); im.onload = () => { const h = 232, c = document.createElement("canvas"); c.width = Math.round(im.naturalWidth / im.naturalHeight * h) || 930; c.height = h; c.getContext("2d").drawImage(im, 0, 0, c.width, h); res(c.toDataURL("image/png")); }; im.onerror = () => res(""); im.src = S().logo || LOGO_DEF; });
  const st = $("pdfStage"); st.innerHTML = offerHTML(p, { front, renders, logo, models: modelImgs(p) });
  await Promise.all([...st.querySelectorAll("img")].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  try { await document.fonts.ready; } catch (e) {}
  const cv = await window.html2canvas(st, { scale: 2, backgroundColor: "#fff", useCORS: true });
  const { jsPDF } = window.jspdf, pdf = new jsPDF("p", "mm", "a4"), pw = 210, ph = 297, pxPage = Math.floor(cv.width * ph / pw);
  // tăiere pe pagini, evitând tăierea prin rânduri: caută o linie albă aproape de margine
  const g = cv.getContext("2d"); let y = 0, first = true;
  while (y < cv.height) {
    let end = Math.min(cv.height, y + pxPage);
    if (end < cv.height) { for (let yy = end; yy > end - 300; yy--) { const row = g.getImageData(0, yy, cv.width, 1).data; let white = true; for (let k = 0; k < row.length; k += 16) if (row[k] < 245) { white = false; break; } if (white) { end = yy; break; } } }
    const c = document.createElement("canvas"); c.width = cv.width; c.height = end - y; c.getContext("2d").drawImage(cv, 0, y, cv.width, end - y, 0, 0, cv.width, end - y);
    if (!first) pdf.addPage(); pdf.addImage(c.toDataURL("image/jpeg", .92), "JPEG", 0, 0, pw, (end - y) * pw / cv.width); first = false; y = end;
  }
  st.innerHTML = "";
  await saveFile(`Oferta_${p.nr}_${slug(p.clientName)}.pdf`, pdf.output("blob"));
}
async function backupJSON() { const files = {}; for (const k of await DB.keys("files")) files[k] = await DB.get("files", k); return JSON.stringify({ app: "metcon-garduri", v: 1, state: ST, files }); }
function dl(k) {
  const p = curP(), sl = p ? `${p.nr}_${slug(p.clientName)}` : "metcon";
  if (k === "pachet") { const files = [["piese_laser.dxf", dxfParts()], ["asezare_foi.dxf", dxfSheets()], ["vedere_ansamblu.dxf", dxfAssembly()], ["lista_debitare.csv", csvCuts()], ["deviz_intern.csv", csvDeviz()], ["deviz_intern.html", devizHTML(p)], ["fisa_productie.html", fisaHTML(p)], ["comanda_furnizor.txt", orderText(p)], ["oferta.html", docWrap("Oferta", offerHTML(p))], ["oferta_whatsapp.txt", waText(p)], ["prompt_randare.txt", aiPrompt(p)], ["proiect.json", JSON.stringify(p, null, 1)]]; saveFile(`${sl}_fabricatie.zip`, G.zip(files)); }
  if (k === "csv") saveFile(`${sl}_debitare.csv`, csvCuts());
  if (k === "devizcsv") saveFile(`${sl}_deviz.csv`, csvDeviz());
  if (k === "deviz") saveFile(`${sl}_deviz.html`, devizHTML(p));
  if (k === "fisa") saveFile(`${sl}_fisa_productie.html`, fisaHTML(p));
  if (k === "dxfPan") saveFile(`${sl}_piese_laser.dxf`, dxfParts());
  if (k === "dxfFoi") saveFile(`${sl}_asezare_foi.dxf`, dxfSheets());
  if (k === "dxfAns") saveFile(`${sl}_vedere_ansamblu.dxf`, dxfAssembly());
  if (k === "ofertaPdf") offerPdf(p);
  if (k === "ofertaHtml") saveFile(`Oferta_${sl}.html`, docWrap("Oferta " + p.nr, offerHTML(p)));
  if (k === "wa") { $("dlgBody").innerHTML = `<h3>Text pentru WhatsApp</h3><p class="note" id="waNote">${p.offer.waTxt != null ? "Text modificat de tine (se păstrează). „Refă din ofertă” îl recalculează." : "Poți modifica textul aici; modificările se păstrează."}</p><textarea id="waT" rows="18">${esc(p.offer.waTxt ?? waText(p))}</textarea><div class="bar"><button class="pri" id="waCopy">Copiază</button><button id="waReset">Refă din ofertă</button></div>`; $("dlg").showModal(); }
  if (k === "comandaTxt") saveFile(`${sl}_comanda.txt`, orderText(p));
  if (k === "refPng") svgToPng(frontSVG(R, { print: true }), 3000).then(d => fetch(d).then(r => r.blob()).then(b => saveFile(`${sl}_referinta.png`, b)));
  if (k === "backup") backupJSON().then(j => saveFile(`metcon_backup_${today()}.json`, j));
}
async function copy(t) { try { await navigator.clipboard.writeText(t); toast("Copiat"); } catch (e) { toast("Copierea nu e permisă aici – selectează textul manual"); } }

/* ================= ACȚIUNI ================= */
function setPath(o, pth, v) { const ks = pth.split("~"); for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = {}; o = o[ks[i]]; } o[ks.at(-1)] = v; }
const valOf = t => t.type === "checkbox" ? t.checked : t.type === "number" ? (t.value === "" ? null : +t.value) : t.value;
let rT; const soft = () => { clearTimeout(rT); rT = setTimeout(softUpdate, 200); };
function softUpdate() {
  const p = curP(); if (!p) return;
  try { compute(p); } catch (err) { console.error(err); toast("Eroare de calcul – verifică valorile introduse"); return; }
  p.lastPrice = R.price; save();
  const k = $("kpis"); if (k) k.innerHTML = kpis();
  setFront();
  R.els.forEach((b, i) => { const r = $("res" + i), w = $("warn" + i); if (r) r.innerHTML = resLine(b); if (w) w.innerHTML = b.warn.map(x => `<div class="warn">${esc(x)}</div>`).join("");
    // câmpurile lipsă se înroșesc / se curăță pe loc, fără redesenarea formularului
    document.querySelectorAll(`#el${i} [data-k]`).forEach(x => { const m = (b.missing || []).includes(x.dataset.k); x.style.borderColor = m ? "#c0392b" : ""; x.style.background = m ? "#fdecea" : ""; x.style.color = m ? "#7a1f14" : ""; }); });
  if (VIEW === "oferta") { const o = $("offPrev"); if (o && !o.contains(document.activeElement)) o.innerHTML = offPrev(p); const t = $("offPr"); if (t && !t.contains(document.activeElement)) t.innerHTML = offPrices(p); else if (t) offPrTot(p); }
}
document.addEventListener("input", e => {
  const t = e.target, p = curP();
  if (t.dataset.e != null) { const el = p.els[+t.dataset.e]; el[t.dataset.k] = valOf(t);
    if (t.dataset.k === "src") setSrc(el, t.value);
    if (t.tagName === "SELECT" && (t.dataset.k === "model" || t.dataset.k === "src")) { compute(p); save(); render(); } else soft(); return; }
  if (t.dataset.o != null) { offSave(p, t); return; }
  if (t.dataset.opr != null) { const f = offTva(p).fx; p.offer.elPr = p.offer.elPr || {}; if (t.value === "") delete p.offer.elPr[t.dataset.opr]; else p.offer.elPr[t.dataset.opr] = +t.value / f; soft(); return; }
  if (t.dataset.ox != null) { const [i, k] = t.dataset.ox.split("~"), x = p.offer.extra[+i]; if (k === "v") x.v = t.value === "" ? 0 : +t.value / offTva(p).fx; else x.t = t.value; soft(); return; }
  if (t.id === "waT") { p.offer.waTxt = t.value; save(); return; }
  if (t.dataset.p) { setPath(p, t.dataset.p.replace(/\./g, "~"), valOf(t)); if (t.dataset.p === "clientName") { const c = ST.clients.find(c => c.name === t.value); p.clientId = c ? c.id : null; } soft(); return; }
  if (t.dataset.s) { setPath(ST.settings, t.dataset.s, valOf(t)); if (t.dataset.s === "tva") recalcTva(t.value); save(); return; }
  if (t.dataset.c) { setPath(ST.catalog, t.dataset.c, valOf(t)); save(); return; }
  if (t.dataset.mod) { const [i, k] = t.dataset.mod.split("~"); ST.models[+i][k] = t.type === "number" ? +t.value : t.value; if (k === "name") delete ST.models[+i].auto; save(); return; }
  if (t.dataset.cl) { const [i, k] = t.dataset.cl.split("~"); ST.clients[+i][k] = t.value; save(); return; }
  if (t.dataset.done) { p.prod.done[t.dataset.done] = t.checked; save(); return; }
  if (t.dataset.fk) { const f = p.files.find(x => x.id === t.dataset.fk); f.kind = t.value; if (f.kind === "dxf") parseDxfFile(f.id); save(); render(); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.e != null && GEN_K.includes(t.dataset.k)) saveGen(curP().els[+t.dataset.e]);
  if (t.dataset.e != null && t.tagName === "SELECT") { compute(curP()); render(); }
  if (t.dataset.lib != null) { const e2 = curP().els[+t.dataset.lib], m = ST.models.find(x => x.id === t.value); e2.lib = t.value || null;
    applyModel(e2, m); save(); compute(curP()); render(); return; }
  if (t.dataset.p === "tencuiala" || t.dataset.p === "pieseMici") render();
  if (t.dataset.p === "status") { const p = curP(); if (["montat", "încasat"].includes(t.value) && !p.prod.learned) { learn(p); p.prod.learned = true; } save(); }
  if (t.dataset.p === "clientName") { const p = curP(), v = t.value.trim(); if (v && !ST.clients.some(c => c.name === v)) { const c = { id: uid(), name: v }; ST.clients.push(c); p.clientId = c.id; save(); toast("Client nou adăugat: " + v); } }
  if (t.dataset.s || t.dataset.c) { if (curP()) try { compute(curP()); } catch (err) { console.error(err); } }
  if (t.id === "fUp") uploadFiles(t.files, $("fKind").value).then(() => { t.value = ""; });
  if (t.id === "pdfUp") importPdf(t.files[0]);
  if (t.id === "logoUp") { const r = new FileReader(); r.onload = () => { S().logo = r.result; save(); render(); }; r.readAsDataURL(t.files[0]); }
  if (t.id === "bkUp") restore(t.files[0]);
});
// textele scrise direct pe ofertă: Enter încheie rândul, lipirea aduce doar text simplu
document.addEventListener("keydown", e => { const t = e.target; if (t.dataset && t.dataset.o != null && e.key === "Enter") { e.preventDefault(); t.blur(); } });
document.addEventListener("paste", e => { const t = e.target.closest && e.target.closest("[data-o]"); if (!t) return; e.preventDefault(); const x = (e.clipboardData || window.clipboardData).getData("text/plain").replace(/\s+/g, " "); document.execCommand("insertText", false, x); });
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const p = curP(), d = b.dataset;
  if (d.add) { p.els.push({ ...G.defs(d.add, S().learn), src: (ST.models || []).length ? "galerie" : "generat de aplicație", id: uid() }); p.lastPrice = compute(p).price; save(); render(); toast("Adăugat: " + T[d.add].name); setTimeout(() => { const el = $("el" + (p.els.length - 1)); el && el.scrollIntoView({ behavior: "smooth" }); }, 50); }
  if (d.del) { if (b.dataset.confirm) { p.els.splice(+d.del, 1); save(); render(); } else { b.dataset.confirm = 1; b.textContent = "Confirmă ștergerea"; } return; }
  if (d.dup) { p.els.splice(+d.dup + 1, 0, { ...clone(p.els[+d.dup]), id: uid() }); save(); render(); }
  if (d.up) { const i = +d.up; if (i > 0) { [p.els[i - 1], p.els[i]] = [p.els[i], p.els[i - 1]]; save(); render(); } }
  if (d.dl) dl(d.dl);
  if (b.id === "oxAdd") { (p.offer.extra = p.offer.extra || []).push({ t: "", v: 0 }); save(); render(); return; }
  if (d.oxdel != null) { p.offer.extra.splice(+d.oxdel, 1); compute(p); save(); render(); return; }
  if (b.id === "oPrReset") { p.offer.elPr = {}; p.offer.extra = []; compute(p); save(); render(); toast("Prețurile din ofertă sunt din nou cele calculate"); return; }
  if (b.id === "oTxReset") { p.offer.txt = {}; save(); render(); toast("Textele din ofertă sunt din nou cele calculate"); return; }
  if (b.id === "waReset") { delete p.offer.waTxt; save(); $("waT").value = waText(p); const n = $("waNote"); if (n) n.textContent = ""; return; }
  if (d.open) { ST.cur = d.open; save(); loadFiles(curP()).then(() => go("configurator")); }
  if (d.pdup) { const src = ST.projects.find(x => x.id === d.pdup), c = clone(src); c.id = uid(); c.nr = S().nextOffer++; c.status = "ofertă"; c.date = today(); c.prod = { done: {}, consumed: false }; c.comanda = { trimisa: false, primita: false }; c.files = clone(src.files || []); ST.projects.push(c); save(); render(); toast("Proiect duplicat"); }
  if (d.prm) { if (b.dataset.confirm) { ST.projects = ST.projects.filter(x => x.id !== d.prm); if (ST.cur === d.prm) ST.cur = null; save(); render(); } else { b.dataset.confirm = 1; b.textContent = "Sigur?"; } return; }
  if (d.ct) { CATTAB = d.ct; render(); }
  if (d.hwrm) { C().hw.splice(+d.hwrm, 1); save(); render(); }
  if (d.ocrm) { C().stock.offcuts.splice(+d.ocrm, 1); save(); render(); }
  if (d.clrm) { ST.clients.splice(+d.clrm, 1); save(); render(); }
  if (d.frm) { p.files = p.files.filter(f => f.id !== d.frm); if (!ST.projects.some(x => (x.files || []).some(f => f.id === d.frm))) { DB.del("files", d.frm); delete FILES[d.frm]; } save(); render(); }
  if (d.imp) applyImport();
  const id = b.id;
  if (id === "newP") newProject(false);
  if (id === "sampleP") newProject(true);
  if (id === "mdAdd") addModel();
  if (id === "mdStd") { ST.libRemoved = []; mergeLibrary().then(() => { save(); render(); toast("Modelele standard au fost readăugate"); }); }
  if (d.pick != null) openPicker(+d.pick);
  if (d.pickm) { const [i, mid] = d.pickm.split("~"); const e2 = curP().els[+i], m = ST.models.find(x => x.id === mid); applyModel(e2, m); $("dlg").close(); save(); compute(curP()); render(); }
  if (d.mdrm) { if (b.dataset.confirm) { const rm = ST.models[+d.mdrm]; if (rm && rm.std) (ST.libRemoved = ST.libRemoved || []).push(rm.id); ST.models.splice(+d.mdrm, 1); save(); render(); } else { b.dataset.confirm = 1; b.textContent = "Sigur?"; } return; }
  if (id === "newCl") { ST.clients.push({ id: uid(), name: "Client nou" }); save(); render(); }
  if (id === "ntAdd") { const v = $("ntK").value.trim().replace(/×/g, "x"); if (/^\d+x\d+x[\d.]+$/.test(v)) { const [a, b2, t] = v.split("x").map(Number); C().tubes[v] = { a, b: b2, t, price: +(D.kgm(a, b2, t) * 6 * 5.2 * 1.21).toFixed(2), src: "estimat din preț/kg", supplier: "Stift" }; save(); render(); } else toast("Scrie profilul ca 90x90x3"); }
  if (id === "nmAdd") { const t = +$("nmT").value, g = $("nmG").value.trim() || "S235"; if (t > 0) { const idm = `${t}-${slug(g)}`; if (C().mats.some(m => m.id === idm)) return toast("Materialul există deja în listă"); C().mats.push({ id: idm, t, grade: g, leiKg: 7.1 }); save(); render(); } }
  if (id === "nhAdd") { const idv = $("nhId").value.trim(); if (!idv) return toast("Completează codul"); C().hw.push({ id: idv, cat: $("nhCat").value, name: $("nhName").value || idv, price: +$("nhPr").value || 0, src: "manual", supplier: "Stift" }); save(); render(); }
  if (id === "ocAdd") { const L = +$("ocL").value; if (L > 0) { C().stock.offcuts.push({ mat: $("ocM").value, len: L, src: "manual" }); save(); render(); } }
  if (id === "consume") consume(p);
  if (id === "copyOrd") copy($("ordTxt").value);
  if (id === "copyPr") copy($("aiPr").value);
  if (id === "waCopy") copy($("waT").value);
  if (id === "dlgClose") $("dlg").close();
  if (id === "updChk") { if (window.MC_ELECTRON && window.MC_ELECTRON.checkUpdate) window.MC_ELECTRON.checkUpdate(); else if (window.MC_CHECK_UPDATE) window.MC_CHECK_UPDATE(); }
  if (id === "dedupe") {
    const sig = p2 => JSON.stringify([p2.nr, p2.clientName, p2.title, p2.els.map(e => { const o = { ...e }; delete o.id; return o; })]);
    const seen = new Set(), before = ST.projects.length; ST.projects = ST.projects.filter(p2 => { const k = sig(p2); if (seen.has(k)) return false; seen.add(k); return true; });
    const cn = new Map(), cb = ST.clients.length; ST.clients = ST.clients.filter(c => { const k = (c.name || "").trim().toLowerCase(); if (cn.has(k)) { ST.projects.forEach(p2 => { if (p2.clientId === c.id) p2.clientId = cn.get(k); }); return false; } cn.set(k, c.id); return true; });
    if (ST.cur && !curP()) ST.cur = null; save(); render(); toast(`Șterse: ${before - ST.projects.length} proiecte și ${cb - ST.clients.length} clienți dublați`); }
  if (id === "logoRm") { S().logo = ""; save(); render(); }
  if (id === "resetSet") { const keep = { logo: S().logo, nextOffer: S().nextOffer }; ST.settings = { ...clone(D.settings), ...keep }; save(); render(); toast("Setări implicite"); }
});
document.addEventListener("click", e => { const a = e.target.closest("a[href^='#']"); if (!a) return; e.preventDefault(); go(a.getAttribute("href").slice(1)); });
addEventListener("hashchange", route);

function learn(p) { const s = S(); p.els.forEach(e => { if (e.oameni && e.zile) { const l = s.learn[e.t] || [e.oameni, e.zile]; s.learn[e.t] = [Math.round((l[0] + e.oameni) / 2 * 10) / 10, Math.round((l[1] + e.zile) / 2 * 100) / 100]; } }); toast("Manopera implicită actualizată din acest proiect"); }
function consume(p) {
  compute(p); const c = C(), rez = { sheets: {}, offcuts: [] };
  for (const m in R.nests) R.nests[m].sheets.filter(s => s.stock).forEach(s => { const k = `${m}|${s.f.id}`; rez.sheets[k] = (rez.sheets[k] || 0) + 1; });
  for (const m in R.cuts) R.cuts[m].used.forEach(u => rez.offcuts.push({ mat: m, len: u.len }));
  p.prod.rezervat = rez;
  for (const m in R.nests) R.nests[m].sheets.filter(s => s.stock).forEach(s => { const k = `${m}|${s.f.id}`; c.stock.sheets[k] = Math.max(0, (c.stock.sheets[k] || 0) - 1); });
  for (const m in R.cuts) { const cu = R.cuts[m]; cu.used.forEach(u => { const i = c.stock.offcuts.findIndex(o => o.mat === m && o.len === u.len); if (i >= 0) c.stock.offcuts.splice(i, 1); }); [...cu.bars, ...cu.used].forEach(b => { if (b.free >= (+S().offcutMin > 0 ? +S().offcutMin : 300)) c.stock.offcuts.push({ mat: m, len: b.free, src: `oferta ${p.nr}` }); }); }
  p.prod.consumed = true; if (STATUS.indexOf(p.status) < 3) p.status = "în producție"; save(); render(); toast("Stoc actualizat, resturile au fost salvate");
}
/* ---------- fișiere ---------- */
async function getFile(id) { if (!id) return null; if (FILES[id]) return FILES[id];
  if (id.startsWith("lib:")) { const f = id.slice(4); try { FILES[id] = f.endsWith(".json") ? await (await fetch("modele/" + f)).json() : { data: "modele/" + f }; } catch (e) { return null; } return FILES[id]; } let d = await DB.get("files", id); if (!d && window.MC_SYNC) { d = await window.MC_SYNC.fetchFile(id); if (d) await DB.set("files", id, d); } if (d) FILES[id] = d; return d; }
async function loadFiles(p) { for (const f of (p && p.files) || []) { await getFile(f.id); if (f.kind === "dxf") parseDxfFile(f.id); }
  for (const m of ST.models || []) { await getFile(m.photoId); if (m.dxfId && !m.std) { await getFile(m.dxfId); parseDxfFile(m.dxfId); } }
  for (const e of (p && p.els) || []) if (e.model === "dxf" && e.dxf) { await getFile(e.dxf); parseDxfFile(e.dxf); } }
function parseDxfFile(id) { const d = FILES[id]; if (!d || SHAPES[id]) return; if (d.shapes) { SHAPES[id] = d.shapes; return; } try { const txt = d.text || atob(d.data.split(",")[1] || ""); SHAPES[id] = G.dxfRead(txt); } catch (e) { SHAPES[id] = []; } }
async function uploadFiles(list, kind) {
  const p = curP();
  for (const f of list) {
    const isDxf = /\.dxf$/i.test(f.name), k = isDxf ? "dxf" : kind, id = uid();
    const data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); if (isDxf) fr.readAsText(f); else fr.readAsDataURL(f); });
    const rec = isDxf ? { text: data, data: "" } : { data: f.type.startsWith("image/") ? await shrink(data) : data };
    FILES[id] = rec; await DB.set("files", id, rec); if (window.MC_SYNC) window.MC_SYNC.pushFile(id, rec);
    p.files.push({ id, name: f.name, type: isDxf ? "application/dxf" : f.type, kind: k });
    if (isDxf) { parseDxfFile(id); toast(`${f.name}: ${SHAPES[id].length} contururi găsite`); }
  }
  save(); render();
}
function shrink(dataUrl, max = 2000) { return new Promise(res => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)); if (s >= 1) return res(dataUrl); const c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .88)); }; img.onerror = () => res(dataUrl); img.src = dataUrl; }); }
/* ---------- TVA: prețurile din catalog sunt cu TVA; la schimbarea cotei se recalculează (decizie Alex, 28.12.2026) ---------- */
let TVA_OK = null;
function recalcTva(raw) {
  const nv = +raw; if (raw === "" || !Number.isFinite(nv) || nv < 0 || nv > 100) return;
  if (TVA_OK == null) { TVA_OK = nv; return; }
  if (nv === TVA_OK) return;
  const f = (1 + nv / 100) / (1 + TVA_OK / 100), c = C();
  for (const k in c.tubes) if (+c.tubes[k].price) c.tubes[k].price *= f;
  for (const h of c.hw) if (+h.price) h.price *= f;
  for (const m of c.mats) if (+m.leiKg) m.leiKg *= f;
  TVA_OK = nv; toast(`Prețurile din catalog au fost recalculate pentru TVA ${nv}%`);
}
/* ---------- import PDF ---------- */
let IMP = [];
const num2 = s => { s = String(s).trim(); if (s.includes(",") && s.includes(".")) s = s.replace(/,/g, ""); else if (s.includes(",")) s = s.replace(",", "."); return +s; };
async function importPdf(file) {
  if (!file) return; const out = $("impOut");
  if (!window.pdfjsLib) { out.innerHTML = `<div class="warn">Modulul PDF nu s-a încărcat încă. Încearcă din nou peste câteva secunde.</div>`; return; }
  out.innerHTML = `<p class="note">Citesc ${esc(file.name)}…</p>`;
  try {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "lib/pdf.worker.min.js";
    const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise, lines = [];
    for (let i = 1; i <= pdf.numPages; i++) { const pg = await pdf.getPage(i), tc = await pg.getTextContent(), rows = {}; tc.items.forEach(it => { const y = Math.round(it.transform[5] / 3); (rows[y] = rows[y] || []).push(it); }); Object.keys(rows).sort((a, b) => b - a).forEach(y => lines.push(rows[y].sort((a, b) => a.transform[4] - b.transform[4]).map(x => x.str).join(" ").replace(/\s+/g, " ").trim())); }
    const full = lines.join("\n"), noVat = /TVA/i.test(full), vat = 1 + S().tva / 100, items = []; let last = null;
    const re = /^(\d{1,3})\s+(.+?)\s+(BUC|SET|KG|ML|M|PAC|PER|BUC\.)\s+([\d.,]+)\s+([\d.,]+)\s+([\d.,]+)(?:\s+([\d.,]+))?$/i;
    const aprox = (a, b) => Math.abs(a - b) <= Math.max(0.05, 0.02 * Math.abs(b));
    for (const l of lines) { const m = l.match(re); if (m) { const q = num2(m[4]), unit = num2(m[5]), c6 = num2(m[6]), c7 = m[7] != null ? num2(m[7]) : null;
        // coloana 6 = cant × preț unitar → prețul e fără TVA dacă a 7-a e TVA-ul (sau totalul cu TVA); altfel regula veche
        const net = aprox(c6, q * unit) && c7 != null && (aprox(c7, c6 * (vat - 1)) || aprox(c7, c6 * vat)) ? true : aprox(c6, q * unit * vat) ? false : null;
        last = { name: m[2], um: m[3], q, unit, net }; items.push(last); } else if (last && l && !/^(Total|Greutate|Intocmit|TOTAL)/i.test(l) && !/\d+\.\d{2}\s*$/.test(l) && !/RON|TOTAL|Kg\b/i.test(l) && /[a-z]{3}/i.test(l) && l.length < 60) { last.name += " " + l; last = null; } }
    const docNr = (full.match(/Nr\.?\s*Comanda\s*:?\s*(\S+)/i) || [])[1] || file.name;
    IMP = items.map(it => { const pr = (it.net ?? noVat) ? it.unit * vat : it.unit; const t = mapItem(it.name, pr); return { ...it, pr, ...t, on: !!t.target }; });
    out.innerHTML = IMP.length ? `<p>Document: <b>${esc(docNr)}</b> · ${IMP.length} poziții · prețuri ${items.some(x => x.net != null) ? "recunoscute pe fiecare rând din coloanele documentului (fără TVA → se adaugă " + S().tva + "%)" : noVat ? "fără TVA (se adaugă " + S().tva + "%)" : "cu TVA"}</p><div class="scroll"><table class="stack"><thead><tr><th>Aplică</th><th>Poziție document</th><th>Se potrivește cu</th><th class="n">Preț vechi</th><th class="n">Preț nou</th></tr></thead><tbody>${IMP.map((x, i) => `<tr><td><input type="checkbox" data-impi="${i}" ${x.on ? "checked" : ""} style="width:22px;height:22px" aria-label="Aplică"></td><td>${esc(x.name)}</td><td>${esc(x.label || "produs nou (feronerie)")}</td><td class="n">${x.old != null ? lei(x.old) : "–"}</td><td class="n">${lei(x.newPrice)}</td></tr>`).join("")}</tbody></table></div><div class="bar"><button class="pri" data-imp="1">Aplică prețurile selectate</button></div>` : `<div class="warn">Nu am găsit poziții de produs în acest PDF. Trimite-mi documentul în Claude și adaug formatul.</div>`;
    IMP.src = `Import ${docNr} ${today()}`;
    out.addEventListener("change", ev => { const i = ev.target.dataset.impi; if (i != null) IMP[+i].on = ev.target.checked; });
  } catch (e) { out.innerHTML = `<div class="warn">Nu am putut citi PDF-ul (${esc(e.message || e)}).</div>`; }
}
function mapItem(name, pr) {
  const c = C(); let m;
  if ((m = name.match(/T[LR]?\s*(\d+)\s*x\s*(\d+)\s*x\s*([\d.,]+)\s*\/\s*(\d+)\s*m/i))) { const a = Math.max(+m[1], +m[2]), b = Math.min(+m[1], +m[2]), t = num2(m[3]), k = `${a}x${b}x${t}`, len = +m[4]; const per6 = pr * 6 / len; return { target: "tube", key: k, label: `Țeavă ${k} (preț / bară 6 m)`, old: c.tubes[k] ? c.tubes[k].price : null, newPrice: per6 }; }
  if ((m = name.match(/TB\w*\s*([\d.,]+)\s*\/\s*([\d.,]+)\s*m?\s*x\s*([\d.,]+)\s*m/i))) { const t = num2(m[1]), w = num2(m[2]), h = num2(m[3]), kg = w * h * t * 7.85, lk = pr / kg, mt = c.mats.find(x => x.t === t); return { target: "mat", key: mt ? mt.id : null, t, label: mt ? `Tablă ${t} mm ${mt.grade} (lei/kg)` : `Tablă nouă ${t} mm`, old: mt ? mt.leiKg : null, newPrice: lk }; }
  const codes = c.hw.map(h => h.id).sort((a, b) => b.length - a.length), hit = codes.find(id => name.toUpperCase().includes(id.toUpperCase()));
  if (hit) { const h = c.hw.find(x => x.id === hit); return { target: "hw", key: hit, label: h.name, old: h.price, newPrice: pr }; }
  const code = (name.match(/\b\d{2}-\d{3}(?:\/\w+)*/) || [])[0];
  return { target: "hwnew", key: code || name.slice(0, 20), label: "", old: null, newPrice: pr };
}
function applyImport() {
  const c = C(); let n = 0;
  for (const x of IMP) { if (!x.on) continue; n++;
    if (x.target === "tube") { const [a, b, t] = x.key.split("x").map(Number); c.tubes[x.key] = { ...(c.tubes[x.key] || { a, b, t, supplier: "Stift" }), price: +x.newPrice.toFixed(2), src: IMP.src }; }
    if (x.target === "mat") { if (x.key) { const mt = c.mats.find(m => m.id === x.key); mt.leiKg = +x.newPrice.toFixed(2); } else c.mats.push({ id: `${x.t}-DC01`, t: x.t, grade: "DC01", leiKg: +x.newPrice.toFixed(2) }); }
    if (x.target === "hw") { const h = c.hw.find(h => h.id === x.key); h.price = +x.newPrice.toFixed(2); h.src = IMP.src; }
    if (x.target === "hwnew") c.hw.push({ id: x.key, cat: "altele", name: x.name, price: +x.newPrice.toFixed(2), src: IMP.src, supplier: "Stift" });
  }
  save(); toast(`${n} prețuri actualizate`); render();
}
async function restore(file) { try { const j = JSON.parse(await file.text()); if (j.app !== "metcon-garduri") throw 0; ST = deepMerge(j.state, freshState()); for (const k in j.files || {}) await DB.set("files", k, j.files[k]); save(); for (const k in FILES) delete FILES[k]; await loadFiles(curP()); render(); toast("Backup restaurat"); } catch (e) { toast("Fișier de backup nevalid"); } }

/* ================= PORNIRE ================= */
(async () => {
  await DB.open();
  ST = (await DB.get("kv", "state")) || null;
  if (!ST) ST = freshState();
  else deepMerge(ST, freshState());
  if (!ST.models) ST.models = [];
  // feroneria nouă din aplicație ajunge și în catalogul salvat (fără să schimbe prețurile existente)
  // țeavă: profilele noi intră în catalog; prețurile încă estimate trec pe prețul real (Baduc), cele scrise de Alex rămân
  for (const k in D.tubes) { const d = D.tubes[k], x = ST.catalog.tubes[k]; if (!x) ST.catalog.tubes[k] = clone(d); else { if (d.ref) x.ref = clone(d.ref); if (/^estimat/.test(x.src || "") && !/^estimat/.test(d.src || "")) { x.price = d.price; x.src = d.src; x.supplier = d.supplier; } } }
  for (const h of D.hw) { const x = ST.catalog.hw.find(y => y.id === h.id); if (!x) ST.catalog.hw.push(clone(h)); else { if (h.kgPair && x.kgPair == null) { x.kgPair = h.kgPair; x.M = h.M; if (/^Balama reglabilă 25-/.test(x.name)) x.name = h.name; } if (h.inc && x.inc == null) { x.inc = clone(h.inc); if (/\(2 cărucioare \+ accesorii\)/.test(x.name)) x.name = h.name; } } }
  await mergeLibrary();
  await loadFiles(curP());
  save(); route();
  let pend = false; document.addEventListener("focusout", () => { if (pend) { pend = false; setTimeout(() => { if (!busy()) render(); }, 50); } });
  const busy = () => { const a = document.activeElement; return a && a.closest && a.closest("#view, #phead") && /INPUT|TEXTAREA|SELECT/.test(a.tagName); };
  window.MC_APP = { get state() { return ST; }, toast, getFile, uid,
    async applyRemote(fn) { fn(ST); if (ST.cur && !curP()) ST.cur = null; await DB.set("kv", "state", ST); await loadFiles(curP()); if (busy()) pend = true; else render(); },
    async putFile(id, rec) { await DB.set("files", id, rec); FILES[id] = rec; delete SHAPES[id]; },
    async allFiles() { const o = {}; for (const k of await DB.keys("files")) o[k] = await DB.get("files", k); return o; } };
  window.dispatchEvent(new Event("mc-app-ready"));
})();
}
