import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function LandingPage() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const a = (delay) =>
    visible
      ? {
          animation: `fadeUp .4s ${delay}s ease both`,
          animationFillMode: "both",
        }
      : { opacity: 0 };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F1923",
        fontFamily: "'DM Sans', sans-serif",
        color: "#E8E0D0",
        overflowX: "hidden",
      }}
    >
      {/* Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Styles */}
      <style>{`
        *{
          box-sizing:border-box;
        }

        html,body{
          margin:0;
          padding:0;
          overflow-x:hidden;
        }

        @keyframes fadeUp {
          from{
            opacity:0;
            transform:translateY(16px)
          }
          to{
            opacity:1;
            transform:translateY(0)
          }
        }

        @keyframes softGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(232,224,208,.0), 0 10px 26px rgba(0,0,0,.18); }
          50%      { box-shadow: 0 0 0 6px rgba(232,224,208,.04), 0 18px 50px rgba(0,0,0,.22); }
        }

        @keyframes blink {
          0%,100%{opacity:1}
          50%{opacity:.3}
        }

        @keyframes trainRoll {
          0%{transform:translateX(-420px)}
          100%{transform:translateX(110vw)}
        }

        @keyframes wheelSpin {
          from{transform:rotate(0deg)}
          to{transform:rotate(360deg)}
        }

        @keyframes smokeRise {
          0%{
            opacity:.5;
            transform:translateY(0) scale(1)
          }
          100%{
            opacity:0;
            transform:translateY(-22px) scale(1.6)
          }
        }

        .rr-btn-ghost {
          background: transparent;
          border: 1px solid rgba(11,37,69,.25);
          color: #0B2545;
          transition: all .2s ease;
        }

        .rr-btn-ghost:hover {
          border-color: #0B2545;
          background: rgba(11,37,69,.06);
        }

        .rr-btn-solid {
          background: #0B2545;
          border: 1px solid #0B2545;
          color: #E8E0D0;
          transition: all .2s ease;
        }

        .rr-btn-solid:hover {
          background: #12386b;
          transform: translateY(-1px);
        }

        .rr-cta-main {
          background: #E8E0D0;
          color: #0B2545;
          border: none;
          transition: all .25s ease;
          min-height: 50px;
        }

        .rr-cta-main:hover {
          transform: translateY(-2px);
          background: #ffffff;
          box-shadow: 0 10px 25px rgba(255,255,255,.08);
        }

        .rr-cta-sub {
          background: transparent;
          color: rgba(232,224,208,.45);
          border: 1px solid rgba(232,224,208,.15);
          transition: all .2s ease;
          min-height: 50px;
        }
        .rr-cta-main:focus-visible,
        .rr-cta-sub:focus-visible,
        .rr-btn-solid:focus-visible,
        .rr-btn-ghost:focus-visible {
          outline: none;
          box-shadow: 0 0 0 4px rgba(232,224,208,.12);
        }

        .rr-cta-sub:hover {
          color: #E8E0D0;
          border-color: rgba(232,224,208,.35);
        }

        .rr-wheel {
          animation: wheelSpin .5s linear infinite;
        }

        .rr-smoke1 {
          animation: smokeRise 1.2s ease-out infinite;
        }

        .rr-smoke2 {
          animation: smokeRise 1.2s .4s ease-out infinite;
        }

        @media (max-width: 768px) {

          .rr-navbar{
            padding: 0 1rem !important;
          }

          .rr-logo-text{
            font-size: 1rem !important;
          }

          .rr-nav-buttons button{
            padding: 6px 14px !important;
            font-size: 12px !important;
          }

          .rr-heading{
            font-size: clamp(2.5rem, 13vw, 5rem) !important;
          }

          .rr-track{
            bottom: 20% !important;
          }

          .rr-train{
            bottom: calc(20% + 18px) !important;
          }

          .rr-stats{
            top: 55px !important;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav
        className="rr-navbar"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1rem, 3vw, 2.5rem)",
          height: 70,
          background: "#E8E0D0",
          borderBottom: "1px solid rgba(15,25,35,.08)",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "#0F1923",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            🚆
          </div>

          <span
            className="rr-logo-text"
            style={{
              fontFamily: "'Syne',sans-serif",
              fontWeight: 800,
              fontSize: "1.35rem",
              letterSpacing: "-0.5px",
              color: "#0B2545",
            }}
          >
            Rush Radar
          </span>
        </div>

        {/* Buttons */}
        <div
          className="rr-nav-buttons"
          style={{
            display: "flex",
            gap: 10,
          }}
        >
          <button
            className="rr-btn-ghost"
            onClick={() => navigate("/login")}
            style={{
              padding: "8px 22px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Login
          </button>

          <button
            className="rr-btn-solid"
            onClick={() => navigate("/register")}
            style={{
              padding: "8px 22px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div
        style={{
          minHeight: "calc(100vh - 70px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: "8vh",
          paddingInline: "1.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* GRID */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(232,224,208,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(232,224,208,.03) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* TRACK */}
        <div
          className="rr-track"
          style={{
            position: "absolute",
            bottom: "22%",
            left: 0,
            right: 0,
            height: 18,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: "rgba(232,224,208,.1)",
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 2,
              background: "rgba(232,224,208,.1)",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              gap: 18,
              alignItems: "center",
            }}
          >
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 10,
                  minWidth: 10,
                  height: "100%",
                  background: "rgba(232,224,208,.07)",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>

        {/* TRAIN */}
        <div
          className="rr-train"
          style={{
            position: "absolute",
            bottom: "calc(22% + 18px)",
            left: 0,
            animation: "trainRoll 9s linear infinite",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 2,
            }}
          >
            {/* ENGINE */}
            <div
              style={{
                width: 72,
                height: 38,
                background: "#E8E0D0",
                borderRadius: "6px 10px 0 0",
                position: "relative",
              }}
            >
              {/* Smoke */}
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  left: 12,
                  width: 8,
                  height: 10,
                  background: "#d4ccc0",
                  borderRadius: "2px 2px 0 0",
                }}
              >
                <div
                  className="rr-smoke1"
                  style={{
                    position: "absolute",
                    top: -12,
                    left: -2,
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "rgba(232,224,208,.25)",
                  }}
                />

                <div
                  className="rr-smoke2"
                  style={{
                    position: "absolute",
                    top: -10,
                    left: 3,
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: "rgba(232,224,208,.2)",
                  }}
                />
              </div>

              {/* Window */}
              <div
                style={{
                  position: "absolute",
                  top: 7,
                  left: 10,
                  width: 18,
                  height: 12,
                  background: "#0F1923",
                  borderRadius: 3,
                  opacity: 0.7,
                }}
              />

              {/* Front */}
              <div
                style={{
                  position: "absolute",
                  right: -12,
                  top: 6,
                  width: 14,
                  height: 28,
                  background: "#d4ccc0",
                  borderRadius: "0 6px 4px 0",
                }}
              />

              {/* Wheels */}
              <div
                style={{
                  position: "absolute",
                  bottom: -6,
                  left: 0,
                  right: 0,
                  display: "flex",
                  justifyContent: "space-around",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rr-wheel"
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: "#0F1923",
                      border: "2px solid rgba(232,224,208,.5)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Coaches */}
            {[[8, 24, 40], [8, 24, 40], [8, 24]].map((wins, ci) => (
              <div
                key={ci}
                style={{
                  width: 58,
                  height: 32,
                  background: "rgba(232,224,208,.92)",
                  borderRadius: 4,
                  position: "relative",
                }}
              >
                {wins.map((l) => (
                  <div
                    key={l}
                    style={{
                      position: "absolute",
                      top: 7,
                      left: l,
                      width: 10,
                      height: 10,
                      background: "#0F1923",
                      borderRadius: 2,
                      opacity: 0.55,
                    }}
                  />
                ))}

                <div
                  style={{
                    position: "absolute",
                    bottom: -6,
                    left: 0,
                    right: 0,
                    display: "flex",
                    justifyContent: "space-evenly",
                  }}
                >
                  {[0, 1].map((i) => (
                    <div
                      key={i}
                      className="rr-wheel"
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: "#0F1923",
                        border: "2px solid rgba(232,224,208,.5)",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LIVE */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            marginBottom: "1.5rem",
            marginTop: "2rem",
            fontSize: 11,
            letterSpacing: "1.4px",
            textTransform: "uppercase",
            color: "rgba(232,224,208,.35)",
            ...a(0),
          }}
        >
          <div
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "rgba(232,224,208,.4)",
              animation: "blink 2s ease infinite",
            }}
          />

          Mumbai Local · Live
        </div>

        {/* HEADING */}
        <h1
          className="rr-heading"
          style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            fontWeight: 800,
            lineHeight: 0.95,
            color: "#E8E0D0",
            marginTop: "-1rem",
            marginBottom: "2rem",
            textAlign: "center",
            letterSpacing: "-2px",
            ...a(0.1),
          }}
        >
          Know before
          <br />
          <span
            style={{
              color: "rgba(232,224,208,.18)",
            }}
          >
            you board.
          </span>
        </h1>

        {/* CTA BUTTONS */}
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
            ...a(0.2),
          }}
        >
          <button
            className="rr-cta-main"
            onClick={() => navigate("/register")}
            style={{
              padding: "14px 34px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              animation: "softGlow 4.5s ease-in-out infinite",
            }}
          >
            Get started
          </button>

          <button
            className="rr-cta-sub"
            onClick={() => navigate("/login")}
            style={{
              padding: "14px 34px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Sign in
          </button>
        </div>

        {/* STATS */}
        <div
          className="rr-stats"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "1.8rem",
            marginTop: "6rem",
            padding: "0 1rem",
            position: "relative",
            top: "45px",
            ...a(0.3),
          }}
        >
          {[
            { n: "8M+", l: "daily riders" },
            null,
            { n: "465", l: "trains" },
            null,
            { n: "99", l: "stations" },
          ].map((s, i) =>
            s === null ? (
              <div
                key={i}
                style={{
                  width: 1,
                  height: 32,
                  background: "rgba(232,224,208,.1)",
                }}
              />
            ) : (
              <div
                key={i}
                style={{
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne',sans-serif",
                    fontSize: "1.8rem",
                    fontWeight: 800,
                    color: "#E8E0D0",
                    lineHeight: 1,
                  }}
                >
                  {s.n}
                </div>

                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(232,224,208,.35)",
                    letterSpacing: ".6px",
                    marginTop: 4,
                  }}
                >
                  {s.l}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;