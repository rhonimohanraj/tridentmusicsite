export interface BlogPost {
  title: string;
  excerpt: string;
  /** Search-result description (120-160 chars) when the excerpt is too short. */
  metaDescription?: string;
  category: string;
  image: string;
  slug: string;
  content: string[];
  /** Optional closing link to the matching city landing page. */
  cityLink?: { before: string; anchor: string; href: string; after: string };
}

export const blogPosts: BlogPost[] = [
  {
    title: "Why Trident Music is the Perfect Choice for Your Regina Wedding",
    excerpt:
      "Discover Why Saskatchewan Couples Choose Manitoba\u2019s Premier DJ Service",
    category: "Weddings",
    image:
      "https://framerusercontent.com/images/N7YHOrvApkBAJM5UaVPtxvwJUBQ.webp?width=1600&height=1010",
    slug: "regina-wedding",
    content: [
      "Planning a wedding in Regina? You\u2019ve probably noticed most DJ services feel the same \u2014 cookie-cutter playlists, generic MCs, and zero energy once the dance floor opens. That\u2019s exactly why couples across Saskatchewan keep booking Trident Music, even though we\u2019re based in Manitoba.",
      "We\u2019ve built our reputation on one thing: dance floors that don\u2019t quit. Not because we play the loudest music, but because our DJs read the room and know exactly when to shift gears. Your aunt who never dances? She\u2019ll be out there. The groomsman who said he\u2019d leave early? Still going at midnight.",
      "Every Regina wedding we do starts with a music consultation. We learn your taste, your crowd, and your must-plays. By the time we show up to your venue, we already know what kind of night it\u2019s going to be \u2014 and we\u2019re ready to make it unforgettable.",
      "We\u2019ve worked with venues across the city \u2014 from the Hotel Sask to the Atlas Hotel, Bushwakker\u2019s private rooms to the Conexus Arts Centre. We know the acoustics, the power setups, and the flow of each space.",
      "Travel is included in your quote. No surprise fees, no extra charges for driving from Brandon. You get the same crew, the same equipment, and the same energy we bring to every Manitoba event \u2014 just in a different province.",
      "If you\u2019re planning a Regina wedding and want a DJ team that actually cares about your night, fill out our inquiry form. We\u2019ll get back to you within 24 hours with a custom quote.",
    ],
  },
  {
    title: "Best Wedding Venues in Regina for Your Perfect Day",
    excerpt:
      "The Ultimate Guide to Regina Wedding Venues from Saskatchewan\u2019s Premier DJ Service",
    category: "Venues",
    image:
      "https://framerusercontent.com/images/zR9r5CJ56r5ck2Xc6sH3aiI8ezE.webp?width=1336&height=751",
    slug: "regina-venues",
    content: [
      "We\u2019ve played at dozens of venues across Regina and Southern Saskatchewan. Here\u2019s our honest take on the best spots for your wedding day \u2014 from a DJ crew that\u2019s seen what works and what doesn\u2019t.",
      "The Hotel Saskatchewan is the crown jewel. The ballroom is stunning, the acoustics are forgiving, and it photographs like a dream. If you want a classic, elegant wedding with a packed dance floor, this is the venue.",
      "The Atlas Hotel has become a go-to for couples who want something modern and flexible. The event spaces are clean and customizable, the staff is easy to work with, and the layout lets us set up for maximum dance floor energy.",
      "For something more intimate, we love working at Wascana Country Club. The views over the lake are gorgeous for ceremony and cocktail hour, and the reception room is the perfect size for a 100\u2013150 person wedding where everyone ends up on the floor.",
      "The Conexus Arts Centre is ideal for larger weddings. The space handles 200+ guests without feeling empty, the built-in sound infrastructure is top-tier, and the parking situation is stress-free for your guests.",
      "No matter which venue you choose, the music is what turns a good wedding into a legendary one. We\u2019ve worked with every major venue in Regina and know exactly how to make each space come alive. Reach out and let\u2019s talk about your date.",
    ],
  },
  {
    title: "Planning Your Winnipeg Wedding: DJ Timeline and Music Guide",
    excerpt:
      "Your Complete Guide to Wedding Entertainment Planning in Manitoba",
    category: "Planning",
    image:
      "https://framerusercontent.com/images/yZg0faxngMsHKWBfLdzZHhRzak.webp?width=1000&height=667",
    slug: "winnipeg-timeline",
    content: [
      "You\u2019ve got the venue, the photographer, and the caterer. But the entertainment timeline is what actually makes or breaks the flow of your wedding night. Here\u2019s the timeline we recommend after hundreds of Winnipeg weddings.",
      "5:00 PM \u2013 Cocktail Hour: Light background music sets the tone while your guests arrive. Think jazz, acoustic covers, lo-fi \u2014 nothing that competes with conversation. This is where first impressions happen.",
      "6:30 PM \u2013 Grand Entrance & Dinner: Your MC introduces the wedding party and you make your entrance. During dinner, we keep the music elegant but present \u2014 volume low enough to talk, high enough to feel the vibe.",
      "8:00 PM \u2013 Speeches & First Dance: The emotional peak of the night. We coordinate mic handoffs, manage volume levels for speeches, and cue your first dance song at exactly the right moment.",
      "8:30 PM \u2013 Dance Floor Opens: This is where we earn our reputation. The first 3\u20134 songs set the energy for the entire night. We start with crowd-pleasers that pull everyone in, then build from there. By 9:30, shoes are off and ties are loose.",
      "11:00 PM \u2013 Last Dance & Send-Off: We\u2019ll work with you to pick the perfect closing song. Something that captures the night and gives everyone one last reason to sing together before you walk out.",
      "This timeline is a starting point \u2014 every wedding is different. During your music consultation, we\u2019ll customize every transition to match your vision. Book your consultation today.",
    ],
  },
  {
    title: "Top 10 Wedding Venues in Winnipeg We Love Working With",
    excerpt: "Our top 10 favorite Winnipeg wedding venues",
    metaDescription:
      "Our top 10 favourite Winnipeg wedding venues, from The Metropolitan to The Fort Garry Hotel, picked by DJs who have played weddings across the city for years.",
    category: "Venues",
    image:
      "https://framerusercontent.com/images/8FxAMW3iIeXfGczdzs3wAtW5g38.jpg?width=1400&height=851",
    slug: "winnipeg-venues",
    content: [
      "After years of playing weddings across Winnipeg, we\u2019ve developed a deep appreciation for the venues that make our job easier \u2014 and your night better. Here are our top 10.",
      "1. The Metropolitan Entertainment Centre \u2014 The grand dame of Winnipeg weddings. The architecture alone makes guests gasp, and the acoustics let us fill the room without blasting. A dream venue for 150\u2013300 guests.",
      "2. The Fort Garry Hotel \u2014 Old-world elegance meets modern sound. The ballroom is stunning and the staff knows how to run a tight event. We\u2019ve done dozens of weddings here and it never disappoints.",
      "3. The Gates on Roblin \u2014 Beautiful outdoor ceremony space with a modern reception hall. The flow from ceremony to cocktails to reception is seamless, which makes our transitions smooth.",
      "4. Club Fenom / Canad Inns Destination Centre \u2014 Don\u2019t let the hotel setting fool you. This space handles large weddings (200+) like a champ, and the built-in lighting rig is a bonus.",
      "5. The Norwood Hotel \u2014 A classic Winnipeg pick with character. The room fills nicely at 120\u2013180 guests, and the dance floor positioning is ideal for keeping energy high.",
      "6. Hazelton Estate \u2014 Rustic meets refined. The barn aesthetic photographs beautifully and the intimate size means the dance floor is always packed because there\u2019s nowhere to hide.",
      "7. Assiniboine Park Pavilion \u2014 The park setting is gorgeous for summer weddings. Natural light during cocktails, then the room transforms for the reception. We love the vibe here.",
      "8. Red River College Exchange District Campus \u2014 Industrial chic at its best. The exposed brick and high ceilings give the space an energy that\u2019s hard to replicate. Perfect for couples who want something different.",
      "9. Manitoba Club \u2014 Exclusive, intimate, and classy. Smaller guest lists (under 120) feel right at home here, and the sound carries beautifully in the dining room.",
      "10. Delta Hotels Winnipeg \u2014 A reliable, well-run venue that\u2019s easy to work with. Great for couples who want a stress-free setup and a room that\u2019s purpose-built for events.",
      "No matter which venue you choose, we\u2019ll visit it beforehand, plan the setup, and make sure the sound and energy are perfect for your space. Let\u2019s talk about your Winnipeg wedding.",
    ],
    cityLink: {
      before: "Planning a Winnipeg wedding? Our page for a ",
      anchor: "wedding DJ in Winnipeg",
      href: "/dj-service/winnipeg",
      after: " covers packages, Winnipeg venues, neighbourhoods and drive times.",
    },
  },
  {
    title: "Best DJ Service In Brandon? Trident Music",
    excerpt:
      "If you\u2019re searching for the best DJ service in Brandon, Manitoba, your search ends here!",
    category: "Brandon",
    image:
      "https://framerusercontent.com/images/x5334o4bG5vQHuHuk1efPc7zs.jpg?width=750&height=500",
    slug: "brandon-best",
    content: [
      "If you\u2019re searching for the best DJ service in Brandon, Manitoba, your search ends here. Trident Music was born in Brandon, and this city is where we cut our teeth \u2014 one basement party, one high school dance, one wedding at a time.",
      "What makes us different? We don\u2019t just show up and press play. Every single event starts with a consultation where we learn your taste, your crowd, and your vision. By the time we walk into your venue, we already know what kind of night it\u2019s going to be.",
      "We\u2019ve played every major venue in the Westman area. The Victoria Inn, the Keystone Centre, the Royal Oak Inn, Assiniboine Community College \u2014 you name it, we\u2019ve rocked it. We know the rooms, the power setups, the acoustics, and the staff.",
      "Our team isn\u2019t a roster of random DJs. Every person on our crew has been trained, mentored, and tested. They know how to read a room, how to transition between genres, and how to keep a dance floor packed from the first song to the last.",
      "We\u2019ve been trusted with hundreds of Brandon weddings, corporate events, grad parties, and socials. The reason people keep coming back? Because their guests don\u2019t stop talking about the music.",
      "Ready to book the best DJ service in Brandon? Fill out our inquiry form and we\u2019ll have a custom quote in your inbox within 24 hours.",
    ],
    cityLink: {
      before: "Planning in Westman? Our page for a ",
      anchor: "wedding DJ in Brandon",
      href: "/dj-service/brandon",
      after: " covers packages, Brandon venues and drive times.",
    },
  },
  {
    title: "Top 10 Reasons to Choose Trident Music for Your Manitoba Event",
    excerpt:
      "Planning a wedding, social, graduation party, or corporate event in Manitoba?",
    category: "Events",
    image:
      "https://framerusercontent.com/images/GqczSXUS9PqYlZ84LTFroKLZ40.webp?width=1000&height=667",
    slug: "top-10-reasons",
    content: [
      "Planning an event in Manitoba? Here are ten reasons Trident Music should be your first and only call.",
      "1. We read the room. Our DJs don\u2019t follow a script. They watch the crowd, feel the energy, and adjust in real time. That\u2019s the difference between a good DJ and a great one.",
      "2. Every event gets a consultation. We don\u2019t show up blind. Before your event, we sit down (or hop on a call) to learn your music taste, your must-plays, your do-not-plays, and the vibe you\u2019re going for.",
      "3. We\u2019ve done hundreds of events. Weddings, grads, corporate galas, socials, fundraisers, holiday parties \u2014 we\u2019ve seen it all and we know how to make each one hit.",
      "4. Professional-grade equipment. Crystal-clear sound systems sized for your venue, intelligent lighting that sets the mood, and wireless mics that actually work. No borrowed speakers from a buddy\u2019s garage.",
      "5. Our MCs are trained performers. They know how to command a room without being cheesy. Smooth introductions, clean transitions, and the right energy for every moment.",
      "6. We cover all of Manitoba and Saskatchewan. Brandon HQ, Winnipeg team, Regina dates. Wherever your event is, we\u2019ll be there with the same crew and the same energy.",
      "7. No hidden fees. Your quote is your quote. Travel, setup, teardown \u2014 it\u2019s all included. No surprises on invoice day.",
      "8. We\u2019re obsessed with music. Our team lives and breathes music across every genre. Top 40, country, classic rock, R&B, hip-hop, EDM \u2014 we don\u2019t just play it, we know it.",
      "9. Backup plans for everything. Second DJ on standby, backup equipment in the trailer, contingency plans for every scenario. Your event is too important for us to wing it.",
      "10. Our reputation speaks for itself. Check our reviews. Talk to past clients. The consistent theme? \u201CThe dance floor was packed all night.\u201D That\u2019s not an accident \u2014 it\u2019s what we do.",
    ],
  },
  {
    title: "Why Trident Music is the Best DJ Service in Brandon",
    excerpt:
      "People across Brandon, Winnipeg, and Manitoba choose Trident Music. Here\u2019s why.",
    category: "Brandon",
    image:
      "https://framerusercontent.com/images/57QszomWEqCBDiWJDPLPv55lQ.webp?width=2000&height=1333",
    slug: "brandon-best-dj",
    content: [
      "People across Brandon, Winnipeg, and Manitoba keep choosing Trident Music. Not because we\u2019re the cheapest. Not because we\u2019re the flashiest. Because when the night is over, every single person at your event had a good time.",
      "We started in Brandon. This is our home. We know the venues, the community, and the expectations. When you hire us, you\u2019re not getting a faceless company \u2014 you\u2019re getting a team that takes personal pride in every event we do in this city.",
      "Our approach is simple: learn what you want, show up prepared, read the room, and keep the energy going until the last song. We don\u2019t do cookie-cutter. Every event gets a custom approach because every crowd is different.",
      "What really sets us apart is our team. Every DJ on our roster has been personally trained and mentored. They don\u2019t just know how to mix \u2014 they know how to perform. How to MC. How to make 200 strangers feel like they\u2019re at the best party of their lives.",
      "We\u2019ve invested in the best equipment in the region. Our sound systems are crystal clear at any volume, our lighting transforms venues, and our backup systems mean nothing ever goes wrong on your night.",
      "Brandon is where we started, and it\u2019s still where we do our best work. If you\u2019re planning an event here, let\u2019s talk. We\u2019ll make it one your guests won\u2019t shut up about.",
    ],
  },
  {
    title: "Why You Shouldn\u2019t Hire Just Based on Price",
    excerpt:
      "While budget matters, hiring based only on price can lead to stress and unmet expectations.",
    category: "Advice",
    image:
      "https://framerusercontent.com/images/dRnpfFfEVluQCFFcxC1UZmJrImA.jpg?width=750&height=500",
    slug: "price-vs-quality",
    content: [
      "We get it. Weddings are expensive. Events have budgets. When you\u2019re comparing DJ quotes and one is half the price of the others, it\u2019s tempting to go with the cheapest option. But here\u2019s what that decision can actually cost you.",
      "The cheapest DJ often means the least experienced. They might be great at mixing in their bedroom, but working a live event with 150+ guests, managing a timeline, MCing speeches, and reading a crowd in real time? That\u2019s a completely different skill set.",
      "Budget DJs often cut corners on equipment. Borrowed speakers, no backup system, cheap wireless mics that cut out during speeches. You won\u2019t notice these things until they go wrong \u2014 and by then, it\u2019s too late.",
      "There\u2019s also the consultation gap. Professional DJ services invest time before your event to learn your taste, your timeline, and your must-plays. Budget options often skip this entirely and show up with a generic playlist and hope for the best.",
      "We\u2019ve heard the stories. Couples who saved $500 on a DJ and spent the entire reception apologizing for the music. Grads where the DJ didn\u2019t know how to handle a young crowd. Corporate events where the sound system couldn\u2019t fill the room.",
      "Your event happens once. The memories your guests take home are shaped by the energy in that room. And the energy in that room is shaped by the person behind the decks.",
      "Invest in someone who treats your event like it matters \u2014 because it does. Get a quote from us and see what professional DJ entertainment actually looks like.",
    ],
  },
  {
    title: "Why a Playlist Can\u2019t Replace a Pro DJ",
    excerpt:
      "A Spotify playlist can\u2019t match the energy, flow, and experience a professional DJ brings.",
    category: "Advice",
    image:
      "https://framerusercontent.com/images/kpBTMuRfzVwtHD0Aiqv2p0ze9lY.png?width=500&height=623",
    slug: "playlist-vs-dj",
    content: [
      "We hear it every once in a while: \u201CWhy don\u2019t we just make a Spotify playlist?\u201D It\u2019s a fair question. Music is music, right? Not quite. Here\u2019s what a playlist can\u2019t do.",
      "A playlist can\u2019t read the room. It doesn\u2019t know that the dance floor emptied because the vibe shifted too fast. It can\u2019t see that the older crowd is finally getting up and adjust accordingly. It just plays the next song on the list.",
      "A playlist can\u2019t MC your event. Who\u2019s going to introduce the wedding party? Coordinate the first dance? Manage the bouquet toss? Handle the mic for speeches? These moments need a real person with real experience.",
      "A playlist can\u2019t handle technical problems. What happens when the Bluetooth disconnects? When the venue\u2019s speakers can\u2019t handle the bass? When someone accidentally bumps the phone? A DJ has backup systems, professional equipment, and the expertise to handle anything.",
      "A playlist can\u2019t create transitions. The difference between a packed dance floor and an empty one is often the transition between songs. A DJ blends tempos, matches energy, and builds momentum. A playlist just... stops one song and starts another.",
      "A playlist can\u2019t take requests in real time. When your guest walks up and asks for that one song that would get everyone going, a DJ can work it in seamlessly. A playlist can\u2019t.",
      "We\u2019re not saying playlists are bad. They\u2019re great for background music at a dinner party. But for your wedding, your grad, your corporate event? You need someone who can turn a room full of people into a dance floor. That\u2019s what we do.",
    ],
  },
  {
    title: "Top 25 Songs For Your Wedding Day!",
    excerpt: "Top 25 songs for your groomsmen to walk down the aisle to.",
    metaDescription:
      "25 wedding songs that never miss, from the ceremony entrance and groomsmen walk to the first dance, parent dances, and the tracks that open the dance floor.",
    category: "Music",
    image:
      "https://framerusercontent.com/images/riAr7RpZCXn4fKvzqPGGvbtsA.jpg?width=500&height=500",
    slug: "top-25-songs",
    content: [
      "Choosing the right songs for your wedding day can feel overwhelming. After hundreds of weddings, here are 25 tracks that never miss \u2014 from the ceremony to the last dance.",
      "Ceremony Entrance: \u201CCanon in D\u201D by Pachelbel, \u201CA Thousand Years\u201D by Christina Perri, \u201CAt Last\u201D by Etta James, \u201CCan\u2019t Help Falling in Love\u201D by Elvis Presley, \u201CAll of Me\u201D by John Legend.",
      "Groomsmen Walk: \u201CThe Boys Are Back in Town\u201D by Thin Lizzy, \u201CThunderStruck\u201D by AC/DC, \u201CBack in Black\u201D by AC/DC, \u201CEnter Sandman\u201D by Metallica, \u201CSharp Dressed Man\u201D by ZZ Top.",
      "First Dance: \u201CPerfect\u201D by Ed Sheeran, \u201CThinking Out Loud\u201D by Ed Sheeran, \u201CYou Are the Best Thing\u201D by Ray LaMontagne, \u201CMake You Feel My Love\u201D by Adele, \u201CI Don\u2019t Want to Miss a Thing\u201D by Aerosmith.",
      "Parent Dances: \u201CMy Girl\u201D by The Temptations, \u201CWhat a Wonderful World\u201D by Louis Armstrong, \u201CStand by Me\u201D by Ben E. King, \u201CUnforgettable\u201D by Nat King Cole, \u201CDance With My Father\u201D by Luther Vandross.",
      "Dance Floor Openers: \u201CUptown Funk\u201D by Bruno Mars, \u201CShut Up and Dance\u201D by Walk the Moon, \u201CI Gotta Feeling\u201D by Black Eyed Peas, \u201CDon\u2019t Stop Believin\u2019\u201D by Journey, \u201CSweet Caroline\u201D by Neil Diamond.",
      "These are starting points. During your music consultation, we\u2019ll build a custom playlist that matches your taste, your crowd, and your vision for the night. Every couple is different \u2014 and your music should be too.",
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
