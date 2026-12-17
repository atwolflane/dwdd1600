function toggleTypeW() {
    const toggled = document.getElementById("weaponToggle").checked;
    const primary = document.getElementById("primaryW");
    const secondary = document.getElementById("secondaryW");
    const P1 = document.getElementById("pA");
    const S1 = document.getElementById("sA");

    if (toggled) {
        primary.style.display = "none";
        secondary.style.display = "block";
        P1.style.display = "none";
        S1.style.display = "block";
    } else {
        primary.style.display = "block";
        secondary.style.display = "none";
        P1.style.display = "block";
        S1.style.display = "none";
    }
}


function showWeapon(wId) {
    const weaponDatabase = {
        primary: {
            w1: {
                name: '"Prince" Long Rifle',
                info: `“Named so after its involvement in the assassination of a Nation Prince. For some – a symbol of defiance against the Nation; For others – a call of duty and sacrifice for one’s Nation.”
An unremarkable yet effective rifle, the ‘M1886’ has served faithfully as the standard issue infantry rifle for both the Nation and Empire for years, boasting a unique smokeless cartridge and a seven-round internal tube magazine that puts it above the capacities of most other rifles. The ergonomics may leave a lot to be desired, but many look towards the ‘M1886’ as the gold standard for any rifle, and it looks to remain a staple of the war for years to come.

Yet, it is perhaps better known as the ‘Prince’ - being used in the assassination of Prince Leido of the Royal Throne, thus causing the first set of bombs to be dropped on Golden Empire territory. Though the war was already well underway between the two vitriolic factions, it was his death that sent the world below the Surface, rendering it into the barren wasteland it is today.

The ‘Prince’ demonstrated its reliability and accuracy then, as it will for the remainder of the war; and perhaps even longer still.`
            },
            w2: {
                name: '"Adjudicator" Repeating Rifle',
                info: `“Named so after an embarrassing deal with the Nation leads into a spiteful revenge – the Empire won’t negotiate with heretics.”
After the failure on the 17th, almost all supplies of the M1886 ‘Prince’ were destroyed on the Golden Empire territory, starving their soldiers from armaments that they desperately needed.

However, after an under the table deal with the Solace Coalition, they retrieved designs and plans—signed and scrunched from the harsh remains of the surface— of a new rifle that could be developed off the frame of the ‘Prince’.

This new rifle was not very well favoured, it had its problems, it was heavy, needed less pressurized rounds which occasionally failed to actuate a bolt catch and hard to maintain with its constant fouling—but it was an undeniable life-saver for the Empire.

The Royal Nation had set up a deal, they’d return a large supply of ‘Prince’ rifles in exchange for schematics of their new rifle, an insult of a trade, but one the Golden Empire shook hands for.
When the wagon of supplies arrived to the meet however, they’d soon be met at gun point, surrounded on all sides by the said rifle.

Civil discussion and legal proceedings are things we as humanity strive for; despite this, in the face of faith, only the word of God matters in the eyes of the Golden Empire.`
            },
            w3: {
                name: '"Kingslayer" Percussion Revolver',
                info: `“Named so for its use in executing corrupt Kings.”
‘So you want to kill a King too? Well do I have the right gun for you!’
‘Often used in execution of Kings for treason or corruption, these Black Powder revolvers are also a great show of force and power! Nothing will leave those Bandits quaking in their boots than this thing!’
‘First, place the Hammer into the half position to allow the cylinder to rotate!'
'Second, you have a percussion cap on every chamber, replace fired ones by prying them off with your finger as necessary!'
'Third, fill each chamber with the right amount of powder, too little? You'll barely scratch someone—too much? You'll rupture the cylinder, so make sure you don't over do it!'
’Fourth, ensure a .44 Lead Ball is added to the chamber, then rotate the cylinder once and use the ram rod to push the Lead Ball firmly into the chamber, an un-seated round will be wildly in-accurate!'
'Lastly, make sure you rotate the cylinder to the right position, then pull the Hammer back firmly! You are now primed and ready!'
'Those Bandits will never know what hit them!'
- An excerpt from an old instruction manual on the usage of a Percussion Revolver.
An infamous revolver formerly used to execute Kings, but also often seen in the hands of Kings themselves, usually reloaded by a second since most Kings lacked military knowledge.
Mostly used as a show of force, it certainly gathered eyes when fired in the sky and leaving a massive plume of smoke in the vicinity—Kings of course—favoured the rather extravagant attention from it.
Despite this, in actual war? It was impractical, slow to reload, heavy, and requiring too many specialised tools and pouches to be carried with—but sure, it was rather powerful, easily the most powerful handgun round of the time, but still not the best—many rifle rounds were still stronger such as the ever popular 577 Alloy.
But despite that, it still had an allure to it, it had a long history in both Royal Nation and Golden Empire past, a revolver like this shaped the past like no other have done before, it was a historical marvel that reminded people of an era that many considered better.. well, better than the one we are in right now.
Or it was just favoured by foolish Soldiers who think they are better than they actually are.`
            },
            w4: {
                name: '"Okhotnik" Hunting Crossbow',
                info: `“Named in for those who sought fun in hunting pests for rations, despite the rather depressing living environments within these caverns.”
More tool than weapon—although you shouldn’t say that when one is aimed at you—the humble crossbow has been a weapon for millenia, a bow string joined and pulled back by a Goat’s foot lever to sling deadly bolts across large distances, making those unfortunate enough to get hit regret walking on the battlefield.

Crossbows were not un-common during the war despite what you might think, the L’Arbalete la Sauterelle Type A D’lmphy was a large crossbow used to sling grenades over great distances, so the production of bow string was plentiful for the Golden Empire, however was a little too plentiful, given how trying to set one up with the right angle in the deep confines of the cave was difficult, so a new purpose had to be found.

Simpler models were made by hunters who wanted to add more fun to hunting pests for rations—given the rather depressing living environment—any amount of dopamine, laughter and smile would help, we’re all human after all.

It saw very limited use in combat otherwise, but had a niche, it was quiet, more than any suppressed gun could be, so Pox tipped arrows wielded by Jaegers who were already proficient in its usage saw use.

Despite everything it is one of the most rudimentary of the Golden Empire arsenal and certainly one to be feared, with nightmare stories of bolts tearing through flesh, making surgery difficult and painful; a powerful symbol of the Golden Empire.`
            },
            w5: {
                name: '"Whisper" Silenced Rifle',
                info: `“Named so after the whispering of prayers by Empire soldiers, as they are bleeding after being shot by this rifle.”
Venerable, iconic, and knock-off are words that would often be used to describe this rifle, yet despite the reputation, it still held up to this very day as a favoured rifle for many Royal Nation soldiers.

‘Inspired’, although that would be a strong word off a German and Golden Empire design, the ‘Whisper’ gained its name for its iconic Silencer designed by Maxim, earning its name from the gasps of Golden Empire soldiers supposedly whispering their last prayers whilst red poured from a severed carotid artery.

Other than that? It’s just another rifle, it wasn’t anything fancy, not all rifles had to be, but it did have one last trick up its sleeve: hunting.

When the war went under the dirt, food was an immediate concern, living off ration cans and stews would only last so long, thus the hunting of flying mammals or rodents were common, however a full powered rifle round would prove rather overkill for such an application, as well as the fact that said rounds could instead be used in the chest of another soldier.

A prototype would be un-earthed, a device able to be slotted where the bolt would rest, feeding a tiny .30-18 Automatic cartridge in a 40 round magazine fired semi-automatically. There were problems however; jams were frequent, the stopping power of .30 Light was debatable, and the magazines are large and cumbersome, making them ill-suited for war.. but just about perfect for a hunter to pick off creatures that live amongst these walls, letting us prolong our starvation just a little longer.`
            },
            w6: {
                name: '"Crestfall" Lever Rifle',
                info: `“Named so after a brutal execution of a Nation King by his own rifle.”
The Nation's dogma was clear: Females were not to be given the rites of royalty, for it would represent bending a knee to the Queen's propaganda. And yet, the King's tongue slipped. My daughter will be given her seat at the table, one way or another,' he so brazenly declared.

The gazes of a dozen Kings burrowed deep into the man, a mixture of pity, shock, and scorn. It wasn't long before he was brought before the people of Avvalia - his people - to stand trial for treason.

He pleaded, begged, and wept in a beggar's rags, his regalia stripped from his body and his own rifle pointed at his head. And yet, the people looked on without sympathy or remorse as the Old Guard brought judgement upon him.`
            },
            w7: {
                name: '"Jesse" Combat Rifle',
                info: `“Named after a local Sergeant Major who invented a technique to rapidly fire this rifle, which is now known and trained by soldiers across the Nation.”
Soon to be phased out of existence by the ubiquitous  ‘Prince’ rifle, this formerly unknown rifle garnered the attention of a certain group of individuals for its sleek wood furniture, light weight, smooth action and massive capacity, proving itself a cut above the rest compared to other ‘generic’ rifles.

This certain group turned out to be the Nation’s Jaeger Corps, and, following their seizure of a would-be production facility within Empire territory, the workers were given the job of manufacturing this no-name rifle - and though these workers had quite a showing of their conviction and loyalty to the Queen’s Will, they were a far cry from the unbreakable zealots of the Lancer Legions.

No-one truly knows what happened inside that facility, as the workers were put to death following the completion of their work, but tortuous labor conditions, corporeal punishment, and even deliberate poisoning would not be out of the question, further fueling the Empire’s propaganda campaign depicting the Nation as bloodthirsty dogs.

Despite the atrocities wrought that day, the methods were nonetheless efficient, and the rifle was particularly adored by the local Sergeant Major - developing a technique where the middle finger would rest on the trigger, with the index and thumb on the bolt, enabling rapid fire on account of the rifle’s particular boons.

It’s said that even the most fearless of Empire men will turn tail and flee if he hears the rapid rapport of this newly-revived rifle, its name now synonymous with the man who realized its true potential.`
            },
            w8: {
                name: '"Equine" Riding Shotgun',
                info: `“Named so after the notorious horse riders of the Golden Empire that executed Nation soldiers with this very shotgun.”
Whilst skirmishes were still waged on the Surface, the Golden Empire's cavalry regiments were amongst the deadliest of their units - said riders often sported this reliable, double-barreled shotgun. Employed as deadly assassins and skirmishers, the corpses of many Royal officers would be found embedded with nine pellets of 00 Buckshot, victims of decisive, decapitating strikes by the Empire's finest.

The shotgun is perhaps best known for its usage in a raid on a Nation Guardhouse in retaliation for the assassination of a Grand Inquisitor on Sacred Grounds, a holy sacrament against those who would dare defile such grounds the irony is not lost on Nation Soldiers.`
            },
            w9: {
                name: '"Volk" Scoped Rifle',
                info: `“Named after an infamous Nation marksman, whose body is terribly mangled on claims of heresy, but the spirit and skill of whom lives in his rifle of choice.”
No-one knew his real name; he didn't speak much to his comrades, and his line of work kept him away from his fellow soldiers in the first place.

Instead, he was known as 'The Wolf - regarded the greatest marksman of the Royal Nation, many of his accolades have been likely been exaggerated in the years following his death. Wielding a mundane rifle with a make-shift scope assembly taken from a 'Jesse' rifle, he was rumored to have over 400 confirmed kills, with one kill at a distance over 2,000 meters. He earned his name from a story where the first kill of a skirmish coincided with the howling of a wolf, striking fear into the hearts of Imperial soldiers as they were helplessly picked off by the unseen sniper.

All legends eventually meet their end the 'Wolf was no different. After being reported missing for weeks, his dessicated and dismembered corpse was found crucified on the stake of heresy, his dog-tags taken and his name lost to the grave.`
            },
            w10: {
                name: '"Judgement" Breech Rifle',
                info: `“Named in remembrance of the Empire soldiers who challenged their enemy’s fault in judgement, and to whom they have shown the undying loyalty upon which the Empire stands – a judgement of their own.”
Though bayonets have fallen out of favor in the caves' confines - manuverability and handling is often paramount to survival in these circumstances - in the case of the ‘Judgement’, the bayonet not only serves as a stalwart backup to the single-shot nature of the rifle, but also a superstitious role.

Corrosive shells hammered into the Empire’s zealots as ‘Able Four’ marched through the hellish scene, gas masks adorned and automatic weapons at the ready. One of, if not the most battle-proven teams of the Royal Nation, this simple artillery ambush would prove to be their undoing - as knightly men blitzed through noxious fumes, flesh peeling and eyes bulging as they skewered the venerated Shock Troopers in cold blood. The horrific sight caused even these grizzled men to hesitate - and those in crucial moments, .577/450 rounds tore through their Vanguards' Shields, their flesh, and soon, their spirit.

… Or so the legend goes.`
            },
            w11: {
                name: '"Hellion" Automatic Shotgun',
                info: `“Named after ‘The Hellion’ – a popular propaganda film produced by the Royal Nation, depicting the gun as the weapon of choice by the possessed worshippers of the Empire.”
‘The Hellion’ was a propaganda film made by the Royal Nation during the development of a new service shotgun designed to compete against the Golden Empire’s ‘Equine’—ironically— the movie depicted the shotgun being used by said Golden Empire men who were possessed by the spirit of the reaper and depicted them as nothing more than crazed madmen who turned on their own soldiers as much as the enemy.

Of course the Royal Nation prevailed in the end, for human grit will always beat unholy worship.

The film made its way across all territories, both the Golden Empire and Solace Coalition, with the Empire mocking the amateur directing and acting.
Nonetheless, a story like this for once gave name to a weapon that didn’t involve any horrific bloodshed, violence or politics.
Perhaps this shows there is still a glimmer of humanity left in this war.`
            },
            w12: {
                name: '"Contract" Service Rifle (UR)',
                info: `“Named so due to it being contracted between the Three Factions for a variety of purposes.”
Now this is a rifle that has some history to it, from a hunting rifle, to a service rifle, to a guardsmen rifle - next to the ‘Virgile’ Carbine Rifle, there wasn’t another rifle that was contracted this much by practically all sides involved, fit and tailored to their needs.

The Royal Nation contracted it for its ability to take the same stripper clip and rounds that the ‘Volk’ rifle used, the Golden Empire contracted it as a middle-ground rifle competing against the Royal Nation’s ‘Jesse’ Rifle, Solace Guardsmen contracted it to serve as the ‘Risvon’ Guardsmen signature weaponry due to the familiarity of the members being former Police units - there was just not a job that this rifle wasn’t suited for.

It even had usage in civilian hunting before the bombs dropped, with a shorter handguard it was one of the few rifles that held a second nickname known as the ‘Lioness’ to civilians - even now, some Solace civilians still possess this rifle in their own personal collection often away from prying eyes.. alongside many Bandits as well who had a similar idea.`
            }
        },
        secondary: {
            w1: {
                name: '"Grace" Service Revolver',
                info: `“Named so as a recognition of the weapon’s reliability and design.”
The Empire's third accepted service pistol design originally known as the Model 3 - the 'Grace' is somewhat of an antiquated design that nonetheless proves reliable in all manner of contexts, from a self-defense implement to a backup for a more conventional primary weapon.

The Empire did not initially commission the design created independently by the Solace Coalition, the Empire first discovered the design in the defense of a Solace milling factory from an unsanctioned Nation attack - and following the discreet seizure and inspection of one of these revolvers by an Imperial Officer, the design was quickly adopted and made a staple of Imperial arsenals.`
            },
            w2: {
                name: '"Hope" Automatic Pistol',
                info: `“Named so by a Solace Coalition Priest, who adorned it with gold and engravings to bring it luck against the demons which lurk these halls.”
Full lore can’t be read. Save yourself.`
            },
            w3: {
                name: '"Honour" Duty Pistol',
                info: `“Named so as the pistol is a symbol of honour, awarded to the valorous Veterans who fought and survived the Great War.”
A pre-war automatic pistol originally known as the M96, this weapon was originally a veteran memorial piece, as the 30 Automatic cartridge was believed to be ineffective in all roles save for close-range self defense.

However, following a war's re-ignition, many veterans vouched for the production of more ammunition, and in turn, more pistols - of which proved its doubters wrong in the hands of capable soldiers.

Ten rounds, surprisingly light recoil, and a complementary detachable stock meant that the pistol was surprisingly flexible for pestering enemies at longer ranges or for dumping lead into them up-close - and though the 30 Automatic cartridge is far from dehabilitiating at extreme ranges, it is still capable of taking a life with ease should the enemy's head be exposed.`
            },
            w4: {
                name: '"Talon" Army Revolver',
                info: `“Named so after the soaring eagles – the symbol of Nation ideology.”
A venerable and well-worn design originating in the Royal Nation's territory, this iconic pistol stands the test of time and serves as a symbol of patriotism and pride within the Royal Nation's ideology - ideals that are similarly represented by the symbol of soaring Eagles, hence the moniker.

Unlike most other weapons, the 'Talon' is mostly produced domestically by the Nation rather than the Solace Coalition, a symbol of defiance against the fanatics - though, the irony of using such a symbol against the Nation's own soldiers is not lost on the Empire.

Perhaps most famously wielded by King Helfort in an Empire Shock Trooper assassination attempt, six shots of 45 Flat proved adequate to put down each and every assailant with zero casualties on the Nation's part, further cementing the pistol's reputation of reliability under mud, muck and grime.`
            },
            w5: {
                name: 'Calvary Sword',
                info: `In the era of firearms, the art of the blade has fallen out of favor not only do they require a fair bit of training in order to avoid breakage from an inexperienced user, but they are time-consuming and expensive to produce relative to a rifle and bayonet, which boast longer reach and the utility of a firearm. Nevertheless, the sword persists as both a status symbol for the elite and in ever-dwindling circumstances where the reliability of a firearm may be questionable.

In a rather strange twist, it was the Royal Nation that perfected steel amongst cavalrymen - though the Empire's riding shotgun proved a deadly implement for hit-and-run tactics, closer quarters and damp conditions could hinder the shotgun's reliability - and that horses were suprisingly durable to buckshot, yet not to a long, sharp steel.

Though cavalry has fallen out of favor given not only the perilous confines of the caves but the presence of the Cave Plague, these blades serve faithfully both as a badge of prestige but as a deadly implement in the tight confines of these hallowed halls.`
            },
            w6: {
                name: '"Negotiator" Pocket Shotgun',
                info: `“Named so – ironically – for its use as a concealable tool of ‘negotiation’ by the soulless Bandits of the Underground.”
Come push to shove, many ‘normal’ people such as you and I don’t wish to participate in a war, a mindless bloodshed, a fruitless endeavour—so we opt to run, and by god do we run far.

‘Bandits’ are a pejorative term given to those who refuse to be conscripted to the war, with either the Royal Nation, Golden Empire or Solace Coalition, these people run, hiding away in fear and are often considered ‘shoot on sight’ to make an example of to the rest.

Using scavenged—or stolen—supplies from previous skirmishes, Bandits had to make-shift and make do with whatever they could get their hands on, for not every Bandit is a nice person just trying to escape the war, there are plenty who will gladly stab you in the back for an extra days worth of supplies.

The ‘Negotiator’ came out of this, a cut down single barrel shotgun that was often whipped out in tense moments during deals or conflicts, the No 3 Shotgun was cheap, easy to find, often left behind in caches and usually not given a second thought of—naturally of course, what use does a single barrel shotgun serve you when you can have two barrels instead?
It doesn’t help that such a weapon remain so unused in caches that they often, due to rust, were falling apart at the seams—or hinge in most cases.

But one barrel, in a slim package that can fit right in the waist band or concealed behind a coat?
Now that might be worth something to someone—especially if they’re on the receiving end of the barrel.`
            },
            w7: {
                name: '"Knell" Silenced Revolver',
                info: `“Named after the knell – the sound of a funeral bell – that symbolizes peace in passing, even to mortal enemies.”
Most people believe that only the Golden Empire wears religion on their shoulders but that simply is not true, Christianity and its variation have been a moral high-ground many of those in the Royal Nation swear by even to the end.

A small cavalry guards known as the 3rd Peters Guard were comprised purely of the most devoted of Christians, adorned with the familiar upside-down cross, they swore their life not to just the Royal Nation but to the Holy Church as well, wielding this very pistol known as the ‘Knell’, named after the ringing of a bell for a funeral, as these soldiers wished no ill will to their enemies—even amongst the vitriol and spite that the Golden Empire gave them—these men and women only wished for a peaceful passing for them.

The weapon itself? A technological marvel for its time, a gas sealing cylinder allowed it to be suppressed using the same Maxim system that the ‘Whisper’ rifle had, a swing out seven round cylinder giving a cut above other revolvers in terms of capacity and reloading, alongside a double action trigger, while heavy, provides a good rate of fire in a roster of single actions.

It was seen as a gift from God, a blueprint discovered by the 3rd Peters Guard themselves in a rubble of a manufacturing plant based near Mexico, of whom immediately commissioned development from the Solace Coalition.`
            },
            w8: {
                name: '"Union" Military Pistol',
                info: `“Named so in remembrance of a collaboration between the Royal Nation and the Solace Coalition in pursuit of a peaceful future.”
Often seen as weak-willed cowards, the Solace Coalition sees many attempted raids on its worksites from unsavoury individuals - lawless bandits looking to get rich off barely armed innocent souls being one of them.

Though the venerable 'Grace' Revolver was and continues to be a favourite amongst Solace Guardsmen for its sheer stopping power, the limited capacity of six shots had a tendency to run out in prolonged firefights against multiple attackers, a detriment that proved lethal in many cases.

Coincidentally, the Royal Nation was in similar need of a new pistol - an alternative to the 'Honour' Pistol that would sate the desires of many overzealous officers who insisted on engaging outside of the sidearm's effective range.

Word soon spread to both factions' officials, and development of the ‘Union’ Pistol began, with the Royal Nation providing ample resources in order to secure a complementary shipment for themselves.

The weapon is now a staple of all factions' armouries, including the Empire - a remarkably advanced handgun for its time, this pistol serves as a symbol of resistance against those who would dare oppress.`
            },
            w9: {
                name: '"Auclair" Lever Pistol',
                info: `“Named by its curators, Jean Auclair and August Woodrow during its development by the Solace Coalition.”
The Solace Coalition provides many supplies to both the two factions in war, Empire and Nation alike, discriminating between neither and keeping their heads down so the war can come to an end sooner.

Very rarely will either side lay a hand on Solace workers as a result, the trust between the two is instrumental to the war, if one side fails to uphold their trust, Solace would be under protection of the other side, and the war would come to a swift end.

But it begs the question, ‘Why dont we just favour a side?', asked Jean Auclair, in-experienced in the war, twirling the cut down Lever Rifle.

‘Because we would be seen as nothing more than rats, and many civilians will be killed.’, said August Woodrow, a veteran and historian.

The Solace Coalition was not only just a faction, but also a refuge for those who did not want to take the life of others, of course—that’d mean giving up a lot of luxuries to live a life of nothing more than mining, assembling and aiding, but that was better than being cut apart by a machine gun.

Lives are not just a resource you can use to ‘win’ the war faster, maybe some day you will learn to appreciate that; but until then, this pistol will serve as a reminder for the people that build your gear, load your guns, feed your hunger and bury your body.`
            }
        }
    };
    const P1 = document.getElementById("pA");
    const S1 = document.getElementById("sA");
    const toggled = document.getElementById("weaponToggle").checked;
    console.log("selected weapon:", wId);

    let sName = toggled ? "secondary" : "primary";
    let activeDiv = toggled ? S1 : P1;

    const selectedWeaponData = weaponDatabase[sName][wId];

    if (selectedWeaponData) {
        activeDiv.querySelector("h2").textContent = selectedWeaponData.name;
        activeDiv.querySelector("p.weapon-info").innerText = selectedWeaponData.info;
    }

    console.log(`updating ${sName} slot with weapon ID: ${wId}`);
}



const selectElP = document.getElementById("primarySelection");
const selectElS = document.getElementById("secondarySelection");
const toggleBtn = document.getElementById("toggleSizeBtn");
const  expandedSize = '4';

toggleBtn.addEventListener('click', () => {
   if (selectElP.hasAttribute('size')) {
}