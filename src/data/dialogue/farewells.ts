import { defineDialogue } from "../types";

/** Name shown in the name tag: the player is the one speaking. */
const PLAYER_NAME = "Jo";

/** Each string is one speech bubble, shown in order. */
const farewell = (...lines: string[]) =>
  defineDialogue({ start: { speaker: PLAYER_NAME, text: lines } });

// Key = model file name in public/models (without .glb)
export const farewells = {
  roberta: farewell(
    "Bye Roberta, thank you for being such a wonderful partner in design for the last 2 years.",
    "Having you around makes the work so much lighter, and you’re always so kind to me. I hope we can meet up one day, either in KL, Barca or Roma!",
  ),
  mark: farewell(
    "Hi Mark, only you get a cap, even though I’m not capping when I say that you’re one of my favorite parts of MP.",
    "You’ve set the bar beyond high for every manager I’ll ever have beyond here. Thank you for being a steadying force in my career and hope to see you one day soon!",
  ),
  eva: farewell(
    "Bye Eva!",
    "I genuinely had a great time working with you and the web product team.",
    "Your meticulousness made me a better designer and allowed me to grow and hone my skills. Hope to stay connected!",
  ),
  martin: farewell(
    "Bye Martin!",
    "I genuinely had a great time working with you and the web product team.",
    "Your meticulousness made me a better designer and allowed me to grow and hone my skills. Hope to stay connected!",
  ),
  geraldine: farewell(
    "Seat partner and worst introvert ever!",
    "Geraldine, thank you for being my office jiejie, I think you also know that I really treasure every moment we spent together and all the Fei Hua and deep talks we have.",
    "I learnt a lot from you, about work and life.",
    "Don’t forget me even though I’m no longer sitting beside you ya!",
  ),
  sofia: farewell(
    "Soooopiah, thank you for being my confidant and best friend in and out of office.",
    "Sitting diagonally from you has brought us so many silly silly stories, and I’ll miss being in such close proximity to you.",
    "Anyway, I’m gonna see you soon to return your winter jackets so this is less a goodbye than a see you soon.",
  ),
  izza: farewell(
    "Bye Izza, you really didn’t lie when you said you were loud when we first met.",
    "Thank you for always matching my energy and laughing at my terrible jokes.",
    "You don’t have to miss me because you’ll mesh well with everyone you meet, but I’ll miss my most loyal audience and whimsigal.",
    "Anyway, I’ll see u on threads hehe.",
  ),
  adee: farewell(
    "Bye Adee, thank you for being such a calm and collected spirit in the office.",
    "You’re never kedekut with your smiles and always ready to layan me and my fitchecks.",
  ),
  isobel: farewell(
    "Bye Isobel, my right hand lady! In the few months of working with you, I really enjoyed talking to you about everything from rhode to Formula 1.",
    "I wish you’d joined sooner so we could have chatted even more and seen even more of your keyboards.",
  ),
  rachel: farewell(
    "Bye Rachel, I’ll miss our big chats that are as easy as turning my chair around.",
    "More importantly though, I will miss your sharp wit and savage jokes. You’re someone that carries yourself really well, in life and in style that I admire.",
  ),
  carol: farewell(
    "Bye Carol, I’ll miss being able to talk to you about all the things we talk about.",
    "Even though you’re sassy, I know you’re always extra kind to me, and I’m grateful for the little friendship we’ve forged here.",
    "Let’s continue to split fyll sets ok!",
  ),
  ira2: farewell(
    "Bye Ira, you were my first friend here in the office. I’m glad that it was you and I in the beginning because we got to speak to each other most at that initial period.",
    "It was my first time back at work after my break, so having someone as calm and self-assured as you was a stabilising part.",
  ),
  kevin: farewell(
    "Bye Kevin, you’re such a cool boss. Your book collection is insane, I’d love to borrow your susan sontag sometime.",
    "Apart from that, I think you give some of the best advice, and I really hope to be like you one day.",
  ),
  kelvin: farewell(
    "Bye papa, me from a year ago would be so shocked by some of the things I’m saying to a head of APAC.",
    "That’s to your credit of course, for being a really fun and sporting person despite being so senior haha. Please allow me one last moment of poking at your age, thank you!",
  ),
  nick: farewell(
    "Bye Nick! You’re a really friendly person and great to chat with.",
    "I’ll miss having a movie buff as a colleague, all the best and don’t forget me if you ever have a movie premiere that needs an extra seat to fill!",
  ),
  rashid: farewell(
    "Bye Rashid, even though we didn’t spend as much as colleagues as the rest of the team, I’m glad we grew close so quickly!",
    "I’m lucky that you see me as a little sister, because I enjoy annoying you a lot hahaaa I’ll see you soon la keep my kopong lekong warm for me ok jgn bau teloq",
  ),
  xinle: farewell(
    "Bye Xinle! Though not much of a bye, you’re stuck with me hehehe.",
    "Thank you for taking care of this annoying, not replying, noisy and ask a lot of questions d meimei.",
    "Luna is lucky to have such a capable mama.",
  ),
  avi: farewell(
    "Bye Avi! Its a shame that you came so late and we have so little time to talk, but I can tell we would’ve been friends!",
    "Seefee youfou nextfext timefime! (Hope you get it now)",
  ),
  marcus: farewell(
    "Bye Tall Marcus! You’re a big presence in the office, literally and figuratively.",
    "Wishing you all the best with work, hope your calls get less stressful and that every new cafe you try is better than the last!",
  ),
  wantze: farewell(
    "Bye Wan Tze, you’re the last Sarawakian standing, which is for the best because I might not have always been accurate when I say “in sarawak it’s different!”",
    "I appreciate the advice you gave yesterday before leaving, and hope to update you soon about how I’m doing!",
  ),
  asyraf: farewell("Bye Asyraf, we didn’t speak much but wishing you all the best in work and life!"),
  hanie: farewell(
    "Bye Hanie, wishing you all the best with your career and fitness journey! Hope you never lose your strong and confident nature, and DGAF attitude!",
  ),
  izzat: farewell(
    "Bye Izzat, hope to read one of the books you’ve written one day! I will buy the hardcopy just to keep it in my prized possessions and brag to people that I know the author.",
  ),
  syafiq: farewell(
    "Bye Syafiq, sorry about the prank hahaha in fact I was the one leaving, I forgot to tell you earlier je. All the best with work and hope to see your mographs out in the wild!",
  ),
};

export type PersonId = keyof typeof farewells;
