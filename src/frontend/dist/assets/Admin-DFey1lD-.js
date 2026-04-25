import { c as createLucideIcon, l as useAuth, h as useMyProfile, d as useNavigate, r as reactExports, j as jsxRuntimeExports, e as LoadingSpinner, N as NeonButton, H as House, u as useMatches, t as useAdminUploadRoomDetails, v as useAdminMarkWinners, w as useAdminListUsers, x as useAdminSetUserActive, y as useAdminAddMatch, b as Shield } from "./index-COalDqTA.js";
import { u as ue } from "./index-BK5s_BjD.js";
import { S as ShieldCheck, U as User } from "./user-CubOkWNl.js";
import { T as Trophy } from "./trophy-iFe78-nq.js";
import { U as Users } from "./users-Cp8FKFUd.js";
import { P as Plus } from "./plus-OeYtjRGp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
      key: "1jlk70"
    }
  ],
  [
    "path",
    {
      d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
      key: "18rp1v"
    }
  ]
];
const ShieldOff = createLucideIcon("shield-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
const STATUS_BADGE = {
  upcoming: "text-primary border-primary/40 bg-primary/10",
  live: "text-green-400 border-green-400/40 bg-green-400/10",
  completed: "text-muted-foreground border-border bg-secondary",
  cancelled: "text-destructive border-destructive/40 bg-destructive/10"
};
const TYPE_BADGE = {
  BR: "text-amber-400 border-amber-400/40 bg-amber-400/10",
  CS: "text-purple-400 border-purple-400/40 bg-purple-400/10"
};
function Admin() {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const navigate = useNavigate();
  const [tab, setTab] = reactExports.useState("matches");
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", "data-ocid": "admin.loading_state" }) });
  }
  if (!isAuthenticated || (profile == null ? void 0 : profile.role) !== "admin") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.empty_state",
        className: "flex flex-col items-center justify-center min-h-[70vh] gap-6 text-center px-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { className: "w-10 h-10 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl", children: "Access Denied" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: !isAuthenticated ? "You must be logged in to access the admin panel." : "You do not have administrator privileges to view this page." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            NeonButton,
            {
              variant: "secondary",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "admin.home_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
                " Back to Home"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 py-2 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl border-glow bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-lg leading-tight text-glow", children: "Admin Panel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: "Pak Tournaments Control Centre" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 bg-card border border-border rounded-xl p-1",
        "data-ocid": "admin.tabs",
        children: [
          { key: "matches", label: "Matches", icon: Trophy },
          { key: "users", label: "Users", icon: Users },
          { key: "add", label: "Add Match", icon: Plus }
        ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `admin.${t.key}_tab`,
            onClick: () => setTab(t.key),
            className: `flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-display font-semibold transition-smooth ${tab === t.key ? "bg-primary/20 text-primary shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "w-3.5 h-3.5" }),
              t.label
            ]
          },
          t.key
        ))
      }
    ),
    tab === "matches" && /* @__PURE__ */ jsxRuntimeExports.jsx(AdminMatches, {}),
    tab === "users" && /* @__PURE__ */ jsxRuntimeExports.jsx(AdminUsers, {}),
    tab === "add" && /* @__PURE__ */ jsxRuntimeExports.jsx(AdminAddMatch, {})
  ] });
}
function AdminMatches() {
  const { data: matches = [], isLoading } = useMatches();
  const uploadRoom = useAdminUploadRoomDetails();
  const markWinners = useAdminMarkWinners();
  const [openRoomId, setOpenRoomId] = reactExports.useState(null);
  const [openWinnersId, setOpenWinnersId] = reactExports.useState(null);
  const [roomForms, setRoomForms] = reactExports.useState({});
  const [winnerForms, setWinnerForms] = reactExports.useState({});
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "md",
        className: "py-8",
        "data-ocid": "admin.matches_loading_state"
      }
    );
  if (matches.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.matches_empty_state",
        className: "rounded-xl bg-card border border-border p-10 flex flex-col items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-10 h-10 text-muted-foreground/25" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: "No matches yet" })
        ]
      }
    );
  }
  const getRoomForm = (match) => roomForms[match.id] ?? {
    roomId: match.roomId ?? "",
    password: match.roomPassword ?? ""
  };
  const getWinnerForm = (id) => winnerForms[id] ?? { first: "", second: "" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: matches.map((match, i) => {
    const isRoomOpen = openRoomId === match.id;
    const isWinnersOpen = openWinnersId === match.id;
    const roomForm = getRoomForm(match);
    const winnerForm = getWinnerForm(match.id);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `admin.match.item.${i + 1}`,
        className: "rounded-xl bg-card border border-border overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start gap-3 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-mono font-bold border rounded-full px-2 py-0.5 ${TYPE_BADGE[match.matchType]}`,
                  children: match.matchType
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-mono border rounded-full px-2 py-0.5 ${STATUS_BADGE[match.status]}`,
                  children: match.status
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
                "#",
                match.id
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm leading-tight", children: match.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground font-mono flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Entry: Rs.",
                match.entryFee
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary/60", children: [
                "🏆 Rs.",
                match.prizeStructure.first,
                " / Rs.",
                match.prizeStructure.second
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
                match.participantCount
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground font-mono", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
              new Date(match.startTime).toLocaleString("en-PK", {
                dateStyle: "medium",
                timeStyle: "short"
              })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 px-4 pb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              NeonButton,
              {
                size: "sm",
                variant: isRoomOpen ? "primary" : "secondary",
                className: "flex-1",
                "data-ocid": `admin.upload_room.${i + 1}`,
                onClick: () => {
                  setOpenRoomId(isRoomOpen ? null : match.id);
                  setOpenWinnersId(null);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                  "Room",
                  isRoomOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              NeonButton,
              {
                size: "sm",
                variant: isWinnersOpen ? "primary" : "secondary",
                className: "flex-1",
                "data-ocid": `admin.mark_winners.${i + 1}`,
                onClick: () => {
                  setOpenWinnersId(isWinnersOpen ? null : match.id);
                  setOpenRoomId(null);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
                  "Winners",
                  isWinnersOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" })
                ]
              }
            )
          ] }),
          isRoomOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border-t border-border bg-secondary/40 p-4 flex flex-col gap-3",
              "data-ocid": "admin.room_form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-primary", children: "Upload Room Details" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    "data-ocid": "admin.room_id_input",
                    placeholder: "Room ID",
                    value: roomForm.roomId,
                    onChange: (e) => setRoomForms((prev) => ({
                      ...prev,
                      [match.id]: { ...roomForm, roomId: e.target.value }
                    })),
                    className: "bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    "data-ocid": "admin.room_password_input",
                    placeholder: "Room Password",
                    value: roomForm.password,
                    onChange: (e) => setRoomForms((prev) => ({
                      ...prev,
                      [match.id]: { ...roomForm, password: e.target.value }
                    })),
                    className: "bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    NeonButton,
                    {
                      variant: "secondary",
                      size: "sm",
                      className: "flex-1",
                      onClick: () => setOpenRoomId(null),
                      "data-ocid": "admin.room_cancel_button",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    NeonButton,
                    {
                      size: "sm",
                      className: "flex-1",
                      isLoading: uploadRoom.isPending,
                      "data-ocid": "admin.room_submit_button",
                      onClick: async () => {
                        try {
                          await uploadRoom.mutateAsync({
                            matchId: match.id,
                            roomId: roomForm.roomId,
                            password: roomForm.password
                          });
                          ue.success("Room details uploaded!");
                          setOpenRoomId(null);
                        } catch (err) {
                          ue.error(
                            err instanceof Error ? err.message : "Failed"
                          );
                        }
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                        " Save"
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          isWinnersOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border-t border-border bg-secondary/40 p-4 flex flex-col gap-3",
              "data-ocid": "admin.winners_form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-primary", children: "Mark Winners" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3 h-3 text-amber-400" }),
                    " 1st Place UID"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      "data-ocid": "admin.winner_first_input",
                      placeholder: "Enter winner UID",
                      value: winnerForm.first,
                      onChange: (e) => setWinnerForms((prev) => ({
                        ...prev,
                        [match.id]: { ...winnerForm, first: e.target.value }
                      })),
                      className: "bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3 h-3 text-muted-foreground" }),
                    " 2nd Place UID"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      "data-ocid": "admin.winner_second_input",
                      placeholder: "Enter runner-up UID",
                      value: winnerForm.second,
                      onChange: (e) => setWinnerForms((prev) => ({
                        ...prev,
                        [match.id]: { ...winnerForm, second: e.target.value }
                      })),
                      className: "bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    NeonButton,
                    {
                      variant: "secondary",
                      size: "sm",
                      className: "flex-1",
                      onClick: () => setOpenWinnersId(null),
                      "data-ocid": "admin.winners_cancel_button",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    NeonButton,
                    {
                      size: "sm",
                      className: "flex-1",
                      isLoading: markWinners.isPending,
                      "data-ocid": "admin.winners_confirm_button",
                      onClick: async () => {
                        if (!winnerForm.first || !winnerForm.second) {
                          ue.error("Enter both winner UIDs");
                          return;
                        }
                        try {
                          await markWinners.mutateAsync({
                            matchId: match.id,
                            first: winnerForm.first,
                            second: winnerForm.second
                          });
                          ue.success("Winners marked!");
                          setOpenWinnersId(null);
                        } catch (err) {
                          ue.error(
                            err instanceof Error ? err.message : "Failed"
                          );
                        }
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3.5 h-3.5" }),
                        " Confirm"
                      ]
                    }
                  )
                ] })
              ]
            }
          )
        ]
      },
      match.id
    );
  }) });
}
function AdminUsers() {
  const { data: users = [], isLoading } = useAdminListUsers();
  const setActive = useAdminSetUserActive();
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "md",
        className: "py-8",
        "data-ocid": "admin.users_loading_state"
      }
    );
  if (users.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.users_empty_state",
        className: "rounded-xl bg-card border border-border p-10 flex flex-col items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 text-muted-foreground/25" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: "No users registered" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono px-1", children: [
      users.length,
      " total user",
      users.length !== 1 ? "s" : ""
    ] }),
    users.map((user, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      UserRow,
      {
        user,
        index: i,
        onToggle: async () => {
          try {
            await setActive.mutateAsync({
              targetId: user.id,
              isActive: !user.isActive
            });
            ue.success(
              `User ${user.isActive ? "deactivated" : "activated"}`
            );
          } catch {
            ue.error("Failed to update user");
          }
        },
        isToggling: setActive.isPending
      },
      user.id
    ))
  ] });
}
function UserRow({
  user,
  index,
  onToggle,
  isToggling
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `admin.user.item.${index + 1}`,
      className: "rounded-xl bg-card border border-border overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-smooth text-left",
            onClick: () => setExpanded((v) => !v),
            "aria-expanded": expanded,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0", children: user.role === "admin" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate leading-tight", children: user.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground truncate", children: [
                    "UID: ",
                    user.uid
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs font-mono border rounded-full px-2 py-0.5 ${user.isActive ? "text-green-400 border-green-400/30 bg-green-400/10" : "text-muted-foreground border-border bg-secondary"}`,
                    children: user.isActive ? "Active" : "Inactive"
                  }
                ),
                expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
              ] })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-secondary/30 px-4 py-3 flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs font-mono", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Contact" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground truncate", children: user.contact || "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Role" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: user.role === "admin" ? "text-primary" : "text-foreground",
                  children: user.role
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Wallet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground", children: [
                "Rs.",
                user.walletBalance
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Joined" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground", children: new Date(user.createdAt).toLocaleDateString("en-PK", {
                dateStyle: "medium"
              }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                size: "sm",
                variant: user.isActive ? "danger" : "secondary",
                className: "flex-1",
                "data-ocid": `admin.toggle_user.${index + 1}`,
                isLoading: isToggling,
                onClick: async (e) => {
                  e.stopPropagation();
                  await onToggle();
                },
                children: user.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { className: "w-3.5 h-3.5" }),
                  " Deactivate"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5" }),
                  " Activate"
                ] })
              }
            ),
            user.role !== "admin" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              NeonButton,
              {
                size: "sm",
                variant: "ghost",
                className: "flex-1",
                "data-ocid": `admin.grant_admin.${index + 1}`,
                onClick: (e) => {
                  e.stopPropagation();
                  ue.info(
                    "Grant admin: contact the canister owner to upgrade role",
                    { duration: 4e3 }
                  );
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5" }),
                  " Grant Admin"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const STATUS_OPTIONS = [
  "upcoming",
  "live",
  "completed",
  "cancelled"
];
function AdminAddMatch() {
  const addMatch = useAdminAddMatch();
  const [form, setForm] = reactExports.useState({
    name: "",
    matchType: "BR",
    entryFee: "",
    prize1: "",
    prize2: "",
    startTime: "",
    status: "upcoming"
  });
  const inputClass = "w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth";
  const handleSubmit = async () => {
    if (!form.name.trim() || !form.entryFee || !form.prize1 || !form.prize2 || !form.startTime) {
      ue.error("Please fill in all fields");
      return;
    }
    try {
      const id = await addMatch.mutateAsync({
        name: form.name.trim(),
        matchType: form.matchType,
        entryFee: Number(form.entryFee),
        prize1: Number(form.prize1),
        prize2: Number(form.prize2),
        startTime: new Date(form.startTime).getTime()
      });
      ue.success(`Match #${id} created successfully!`);
      setForm({
        name: "",
        matchType: "BR",
        entryFee: "",
        prize1: "",
        prize2: "",
        startTime: "",
        status: "upcoming"
      });
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to create match"
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-glow rounded-xl bg-card p-4 flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base", children: "New Match" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "match-name",
          className: "text-xs font-mono text-muted-foreground",
          children: "Match Name"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "match-name",
          "data-ocid": "admin.add_match_name",
          placeholder: "e.g. Free Fire BR #1 — Solo Showdown",
          value: form.name,
          onChange: (e) => setForm({ ...form, name: e.target.value }),
          className: inputClass
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: "Match Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["BR", "CS"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": `admin.match_type_${t.toLowerCase()}`,
          onClick: () => setForm({ ...form, matchType: t }),
          className: `flex-1 py-2.5 rounded-lg text-sm font-mono font-bold border transition-smooth ${form.matchType === t ? t === "BR" ? "border-amber-400/60 bg-amber-400/15 text-amber-400" : "border-purple-400/60 bg-purple-400/15 text-purple-400" : "border-border bg-secondary text-muted-foreground hover:border-border/80 hover:text-foreground"}`,
          children: t === "BR" ? "⚔️ BR" : "🛡️ CS"
        },
        t
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "match-fee",
          className: "text-xs font-mono text-muted-foreground",
          children: "Entry Fee (Rs.)"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "match-fee",
          "data-ocid": "admin.add_match_fee",
          type: "number",
          placeholder: "e.g. 30",
          min: "0",
          value: form.entryFee,
          onChange: (e) => setForm({ ...form, entryFee: e.target.value }),
          className: inputClass
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "match-prize1",
            className: "text-xs font-mono text-amber-400/80",
            children: "🥇 1st Prize (Rs.)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "match-prize1",
            "data-ocid": "admin.add_match_prize1",
            type: "number",
            placeholder: "e.g. 300",
            min: "0",
            value: form.prize1,
            onChange: (e) => setForm({ ...form, prize1: e.target.value }),
            className: inputClass
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "match-prize2",
            className: "text-xs font-mono text-muted-foreground",
            children: "🥈 2nd Prize (Rs.)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "match-prize2",
            "data-ocid": "admin.add_match_prize2",
            type: "number",
            placeholder: "e.g. 150",
            min: "0",
            value: form.prize2,
            onChange: (e) => setForm({ ...form, prize2: e.target.value }),
            className: inputClass
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "match-start-time",
          className: "text-xs font-mono text-muted-foreground flex items-center gap-1",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
            " Start Time"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "match-start-time",
          "data-ocid": "admin.add_match_time",
          type: "datetime-local",
          value: form.startTime,
          onChange: (e) => setForm({ ...form, startTime: e.target.value }),
          className: inputClass
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "match-status",
          className: "text-xs font-mono text-muted-foreground",
          children: "Status"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "match-status",
          "data-ocid": "admin.add_match_status",
          value: form.status,
          onChange: (e) => setForm({ ...form, status: e.target.value }),
          className: `${inputClass} appearance-none cursor-pointer`,
          children: STATUS_OPTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, className: "bg-card text-foreground", children: s.charAt(0).toUpperCase() + s.slice(1) }, s))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      NeonButton,
      {
        size: "lg",
        className: "w-full mt-1",
        onClick: handleSubmit,
        isLoading: addMatch.isPending,
        "data-ocid": "admin.add_match_submit",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          " Create Match"
        ]
      }
    )
  ] });
}
export {
  Admin as default
};
