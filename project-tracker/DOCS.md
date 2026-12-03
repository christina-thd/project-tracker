# Project Tracker

Keep track of what's to do and what's ready to test (or to print), for every project you're working on.

## Getting started

1. Open **Projects** in the Home Assistant sidebar.
2. Tap **Add the first person** and type your name.
3. Tap **Add your first project** and give it a name. An emoji and a color are picked for it; change them if you like.
4. Tap the round **+** at the bottom right, type, and tap **+** again (or press Enter). That's it: it's on the **Todo** list.

## People

Everyone in the house has their own projects. The home screen ("Who's this?") has a tile per person, with how many
items they have open: tap yours to see your projects. Each phone or PC remembers who picked it last and the project
they were on, so after the first time it opens straight where you left off.

To pick someone else, tap your emoji at the top right of a project, or **Not *name*?** above your projects (the back
button works too).
On the home screen, **Add person** adds someone, and **⋯** on a tile renames them, changes their emoji, or deletes them
(with all their projects: type **delete** to confirm, since it can't be undone).

There are no passwords: anyone can pick anyone. It's for keeping things tidy, not private.

## The lists

Every item is in one of three lists:

| List              | Means                                    |
|-------------------|------------------------------------------|
| **Todo**          | Still to be done                         |
| **Test**          | Built, waiting for you to try it         |
| **Done**          | Tested and finished                      |

Tap the round button in front of an item to move it to the next list: Todo → Test → Done.
A message at the bottom offers **Undo** for a few seconds; tap the message to dismiss it. Saving or adding an item,
a project or a person shows one too, with **Undo** to put it back as it was.

Tap the item itself to open it: change its text, add notes (how to test it, a link, …), or move it to any list,
then tap **Save**. **Delete** removes it. Closing it (**Close**, a swipe down, back) with changes that aren't saved
asks **Discard changes?** first: **Keep editing** goes back to them, **Discard** drops them. Adding things and new
projects or people ask the same when something is typed but not added.

Drag a Todo or Test item by the dots on its right to put it in another order: the order is kept, on every screen. New
items, and items moved into a list, go on top.

### Testing

An item in **Test** opens for testing: its text and notes to read, and two buttons.

- **Passed** moves it to Done.
- **Didn't pass** opens a box for what went wrong; **Move to Todo** adds that to its notes, with the date, and sends it
  back to Todo.

Both offer **Undo** in the message at the bottom. To change the item without testing it, tap **✎ Edit** at the top: the
same sheet becomes editable, and **Save** keeps it in Test. A **Done** item has no kind or backlog, and its notes are there to
read; it can still be moved to another list, changed and saved, or deleted.

## The backlog

For things that can't be done for now, without deleting them: open the item and tap **Move to backlog**, under its
list. It leaves the three lists and isn't counted as open. The backlog shows dimmed and grey at the bottom of Todo,
only when it has something in it; **Hide** folds it away (each phone or PC remembers that) and **Show** brings it back.
Tap an item in it to open it, then **Back to Todo**, or pick any list and tap **Save**.

## Adding things quickly

The round **+** at the bottom right opens a small sheet that adds to **the project you're on**. Pick **Todo** or
**Test** at the top: it always starts on Todo, whichever tab you're on. Next to it, pick what it is:
🐞 bug, ✨ feature or 📝 other (the last one you picked is kept). Bugs and features show their emoji in the list;
change it any time from the item, then tap **Save**.

Type and tap **+** (or press Enter): it's added, a green line below says what was added, and the field clears for the
next one, so you can add several in a row. **Add a note** opens a box for notes on it (how to test it, a link, …);
**No note** hides it again. Tap **Close** (or swipe the sheet down) when you're finished. On a PC, press **n** (or **+**) to open it and Escape to close it.

## Projects

After picking yourself you see your projects (just yours): the most recently active first, with how many items each
has in Todo and Test. Tap one to open it; the back button brings you back to the list. With more than a few projects
there's a search field too: type part of a name and press Enter to jump to the first match.

Inside a project, its name is at the top: tap it for the same list in a sheet, to switch quickly. The bar at the top,
with the Todo, Test and Done tabs, stays in place while you scroll.

In both lists, **⋯** next to a project renames it, sets its GitHub repo or makes it a 3D printing project, changes its
emoji or color, clears its done items,
or deletes it (with everything in it: type **delete** to confirm, since it can't be undone). **New project** at the
bottom adds one and opens it.

A project with a **GitHub repo** shows GitHub's logo next to its name at the top, and on its row in the project list: tap it
to open the repo. Set it at the bottom of the project's sheet, with **GitHub** picked: type `you/project` after
`github.com/`, or paste the repo's link.

### 3D printing projects

Pick **3D printing** instead of **GitHub** at the bottom of the project's sheet (new projects start on GitHub). Then:

- its lists are **Todo**, **To print** and **Printed**, and its items have no bug / feature / other;
- every item can have **links to the files to print** (web addresses or paths, up to 10): add them with the item or in
  its sheet in Todo (**+ Add a link**, **×** to remove one). In To print and Printed each one has **Copy** (to paste it
  into your slicer) and **Open** (in the browser, for a web address). Items with links show 🔗 in the list;
- every item can have a **filament**: tap the **Filament** row for its material (PLA, normal or matte, PETG, ABS, TPU,
  Nylon, Wood, or **Other** to type one) and its color (or **Other** for any color). The list shows it on the item, e.g.
  "● PETG, Orange", and the item's stripe takes the color;
- an item in To print opens with **Printed** and **Print failed**, like a test (Print failed goes back to Todo with
  your note), and **✎ Edit** to change it without printing it.

Pick GitHub again to turn it back into a normal project; nothing in it is lost.

Every project has an **emoji**, shown next to its name. When you add a project, one is suggested from its name as you
type ("Garden sensors" → 🌱, "Budget" → 💰); if nothing fits, it's one no other project uses yet. Pick another from
the grid, or tap the field below it and pick any emoji from your keyboard's emoji keys. The project's **color** marks its items and the + button.

**Clear** in the Done list removes the project's done items; it asks first (tap it again), and the message after it offers **Undo**.

## Phone and PC

On a phone you see one list at a time, picked with the tabs. On a wide screen the three lists sit side by side.
Everything you change shows up straight away on every screen that has the tracker open.

If the connection to Home Assistant is lost for more than a few seconds, an **Offline** badge shows next to the
title. It reconnects by itself and the badge goes away; until then, changes made on other screens don't show.

To have it like an app on your phone, open the direct address `http://<your-homeassistant-ip>:3200/` in the
browser and choose **Add to Home Screen**. It works in the Home Assistant app too, from the sidebar.

## Install as an app on Android

Chrome on Android only installs an app from a secure (https) address with a trusted certificate. If Home Assistant
already has one for your own domain (e.g. Let's Encrypt, in its `ssl` folder), the add-on can use it:

1. In the add-on's **Configuration** tab, turn on **ssl**. `certfile` and `keyfile` are the certificate's files in the
   `ssl` folder (`fullchain.pem` and `privkey.pem` by default). Restart the add-on.
2. Make your domain point to Home Assistant's address on your home network, e.g. with a DNS rewrite in your router or
   AdGuard Home (`ha.example.com` → `192.168.1.10`).
3. On the phone, open `https://<your-domain>:3201/` in Chrome, then ⋮ → **Install app**.

Don't forward port 3201 on your router: there are no passwords, so keep it on your home network. The plain address on
port 3200 keeps working as before, and a renewed certificate is picked up by itself.

## Your data

Projects and items are saved in the add-on's own storage (`/data/tracker.json`) and are kept across updates and
restarts. Home Assistant backups include it.
