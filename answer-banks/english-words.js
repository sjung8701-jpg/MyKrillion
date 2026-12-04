// Puffer Party — english-words expansion bank.
// Existing question IDs and canonical names; new entries default to Deep Cut.
// See SOURCE-NOTICES.txt and the accompanying license files.
// Puffer Party / Daily Dive — cumulative answer expansion, batch 2.
// Original source notices: ANSWER-BANK-README.txt, ISO-LICENSE.txt, FAKER-LICENSE.txt.
// Batch 2: hand-curated names and selected standard English dictionary words.
/* Selected English dictionary word additions: SCOWL / Debian hunspell-en-us.
This package was debianized by David Coe <davidc@debian.org>
on Sun, 15 Jun 2003.

SCOWL (Spell Checker Oriented Word Lists) is a collection of 
English word lists maintained by Kevin Atkinson 
<kevina@users.sourceforge.net>

It was downloaded from:
http://prdownloads.sourceforge.net/wordlist/scowl-5.tar.gz

SF project page:
http://wordlist.sourceforge.net/

Copyright: (extracted from the SCOWL README file):

The collective work is Copyright 2000-2011 by Kevin Atkinson as well
as any of the copyrights mentioned below:

  Copyright 2000-2011 by Kevin Atkinson

  Permission to use, copy, modify, distribute and sell these word
  lists, the associated scripts, the output created from the scripts,
  and its documentation for any purpose is hereby granted without fee,
  provided that the above copyright notice appears in all copies and
  that both that copyright notice and this permission notice appear in
  supporting documentation. Kevin Atkinson makes no representations
  about the suitability of this array for any purpose. It is provided
  "as is" without express or implied warranty.

Alan Beale <biljir@pobox.com> also deserves special credit as he has,
in addition to providing the 12Dicts package and being a major
contributor to the ENABLE word list, given me an incredible amount of
feedback and created a number of special lists (those found in the
Supplement) in order to help improve the overall quality of SCOWL.

The 10 level includes the 1000 most common English words (according to
the Moby (TM) Words II [MWords] package), a subset of the 1000 most
common words on the Internet (again, according to Moby Words II), and
frequently class 16 from Brian Kelk's "UK English Wordlist
with Frequency Classification".

The MWords package was explicitly placed in the public domain:

    The Moby lexicon project is complete and has
    been place into the public domain. Use, sell,
    rework, excerpt and use in any way on any platform.

    Placing this material on internal or public servers is
    also encouraged. The compiler is not aware of any
    export restrictions so freely distribute world-wide.

    You can verify the public domain status by contacting

    Grady Ward
    3449 Martha Ct.
    Arcata, CA  95521-4884

    grady@netcom.com
    grady@northcoast.com

The "UK English Wordlist With Frequency Classification" is also in the
Public Domain:

  Date: Sat, 08 Jul 2000 20:27:21 +0100
  From: Brian Kelk <Brian.Kelk@cl.cam.ac.uk>

  > I was wondering what the copyright status of your "UK English
  > Wordlist With Frequency Classification" word list as it seems to
  > be lacking any copyright notice.

  There were many many sources in total, but any text marked
  "copyright" was avoided. Locally-written documentation was one
  source. An earlier version of the list resided in a filespace called
  PUBLIC on the University mainframe, because it was considered public
  domain.

  Date: Tue, 11 Jul 2000 19:31:34 +0100

  > So are you saying your word list is also in the public domain?

  That is the intention.

The 20 level includes frequency classes 7-15 from Brian's word list.

The 35 level includes frequency classes 2-6 and words appearing in at
least 11 of 12 dictionaries as indicated in the 12Dicts package.  All
words from the 12Dicts package have had likely inflections added via
my inflection database.

The 12Dicts package and Supplement is in the Public Domain.

The WordNet database, which was used in the creation of the
Inflections database, is under the following copyright:

  This software and database is being provided to you, the LICENSEE,
  by Princeton University under the following license.  By obtaining,
  using and/or copying this software and database, you agree that you
  have read, understood, and will comply with these terms and
  conditions.:

  Permission to use, copy, modify and distribute this software and
  database and its documentation for any purpose and without fee or
  royalty is hereby granted, provided that you agree to comply with
  the following copyright notice and statements, including the
  disclaimer, and that the same appear on ALL copies of the software,
  database and documentation, including modifications that you make
  for internal use or for distribution.

  WordNet 1.6 Copyright 1997 by Princeton University.  All rights
  reserved.

  THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON
  UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
  IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON
  UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF MERCHANT-
  ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF THE
  LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT INFRINGE ANY
  THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR OTHER RIGHTS.

  The name of Princeton University or Princeton may not be used in
  advertising or publicity pertaining to distribution of the software
  and/or database.  Title to copyright in this software, database and
  any associated documentation shall at all times remain with
  Princeton University and LICENSEE agrees to preserve same.

The 40 level includes words from Alan's 3esl list found in version 4.0
of his 12dicts package.  Like his other stuff the 3esl list is also in the
public domain.

The 50 level includes Brian's frequency class 1, words words appearing
in at least 5 of 12 of the dictionaries as indicated in the 12Dicts
package, and uppercase words in at least 4 of the previous 12
dictionaries.  A decent number of proper names is also included: The
top 1000 male, female, and Last names from the 1990 Census report; a
list of names sent to me by Alan Beale; and a few names that I added
myself.  Finally a small list of abbreviations not commonly found in
other word lists is included.

The name files form the Census report is a government document which I
don't think can be copyrighted.

The file special-jargon.50 uses common.lst and word.lst from the
"Unofficial Jargon File Word Lists" which is derived from "The Jargon
File".  All of which is in the Public Domain.  This file also contain
a few extra UNIX terms which are found in the file "unix-terms" in the
special/ directory.

The 55 level includes words from Alan's 2of4brif list found in version
4.0 of his 12dicts package.  Like his other stuff the 2of4brif is also
in the public domain.

The 60 level includes all words appearing in at least 2 of the 12
dictionaries as indicated by the 12Dicts package.

The 70 level includes Brian's frequency class 0 and the 74,550 common
dictionary words from the MWords package.  The common dictionary words,
like those from the 12Dicts package, have had all likely inflections
added.  The 70 level also included the 5desk list from version 4.0 of
the 12Dics package which is the public domain.

The 80 level includes the ENABLE word list, all the lists in the
ENABLE supplement package (except for ABLE), the "UK Advanced Cryptics
Dictionary" (UKACD), the list of signature words in from YAWL package,
and the 10,196 places list from the MWords package.

The ENABLE package, mainted by M\Cooper <thegrendel@theriver.com>,
is in the Public Domain:

  The ENABLE master word list, WORD.LST, is herewith formally released
  into the Public Domain. Anyone is free to use it or distribute it in
  any manner they see fit. No fee or registration is required for its
  use nor are "contributions" solicited (if you feel you absolutely
  must contribute something for your own peace of mind, the authors of
  the ENABLE list ask that you make a donation on their behalf to your
  favorite charity). This word list is our gift to the Scrabble
  community, as an alternate to "official" word lists. Game designers
  may feel free to incorporate the WORD.LST into their games. Please
  mention the source and credit us as originators of the list. Note
  that if you, as a game designer, use the WORD.LST in your product,
  you may still copyright and protect your product, but you may *not*
  legally copyright or in any way restrict redistribution of the
  WORD.LST portion of your product. This *may* under law restrict your
  rights to restrict your users' rights, but that is only fair.

UKACD, by J Ross Beresford <ross@bryson.demon.co.uk>, is under the
following copyright:

  Copyright (c) J Ross Beresford 1993-1999. All Rights Reserved.

  The following restriction is placed on the use of this publication:
  if The UK Advanced Cryptics Dictionary is used in a software package
  or redistributed in any form, the copyright notice must be
  prominently displayed and the text of this document must be included
  verbatim.

  There are no other restrictions: I would like to see the list
  distributed as widely as possible.

The 95 level includes the 354,984 single words, 256,772 compound
words, 4,946 female names and the 3,897 male names, and 21,986 names
from the MWords package, ABLE.LST from the ENABLE Supplement, and some
additional words found in my part-of-speech database that were not
found anywhere else.

Accent information was taken from UKACD.

My VARCON package was used to create the American, British, and
Canadian word list. 

Since the original word lists used used in the VARCON package came
from the Ispell distribution they are under the Ispell copyright:

  Copyright 1993, Geoff Kuenning, Granada Hills, CA
  All rights reserved.

  Redistribution and use in source and binary forms, with or without
  modification, are permitted provided that the following conditions
  are met:

  1. Redistributions of source code must retain the above copyright
     notice, this list of conditions and the following disclaimer.
  2. Redistributions in binary form must reproduce the above copyright
     notice, this list of conditions and the following disclaimer in the
     documentation and/or other materials provided with the distribution.
  3. All modifications to the source code must be clearly marked as
     such.  Binary redistributions based on modified source code
     must be clearly marked as modified versions in the documentation
     and/or other materials provided with the distribution.
  (clause 4 removed with permission from Geoff Kuenning)
  5. The name of Geoff Kuenning may not be used to endorse or promote
     products derived from this software without specific prior
     written permission.

  THIS SOFTWARE IS PROVIDED BY GEOFF KUENNING AND CONTRIBUTORS ``AS
  IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
  LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS
  FOR A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL GEOFF
  KUENNING OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT,
  INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
  BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
  LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
  CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
  LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN
  ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
  POSSIBILITY OF SUCH DAMAGE.

*/
window.PufferAnswerBanks.register("english-words", {
  "153": {
    "title": "Name a five-letter English word starting with S and ending in E",
    "answers": {
      "scree": "scree",
      "sedge": "sedge",
      "segue": "segue",
      "seine": "seine",
      "seise": "seise",
      "selle": "selle",
      "setae": "setae",
      "shive": "shive",
      "shote": "shote",
      "shute": "shute",
      "singe": "singe",
      "slake": "slake",
      "smite": "smite",
      "smote": "smote",
      "soave": "soave",
      "socle": "socle",
      "sonde": "sonde",
      "spile": "spile",
      "sprue": "sprue",
      "stele": "stele",
      "stere": "stere",
      "stope": "stope",
      "stupe": "stupe",
      "sucre": "sucre",
      "sycee": "sycee"
    }
  },
  "155": {
    "title": "Name a five-letter English word containing a double letter",
    "answers": {
      "aalii": "aalii",
      "achoo": "achoo",
      "addax": "addax",
      "addle": "addle",
      "agger": "agger",
      "aggro": "aggro",
      "akees": "akees",
      "allee": "allee",
      "allyl": "allyl",
      "annal": "annal",
      "annul": "annul",
      "arras": "arras",
      "arris": "arris",
      "assai": "assai",
      "assoc": "assoc",
      "atoll": "atoll",
      "attar": "attar",
      "baccy": "baccy",
      "bally": "bally",
      "banns": "banns",
      "batty": "batty",
      "beery": "beery",
      "benne": "benne",
      "betta": "betta",
      "bevvy": "bevvy",
      "biddy": "biddy",
      "billy": "billy",
      "bitty": "bitty",
      "bleep": "bleep",
      "bloop": "bloop",
      "boffo": "boffo",
      "boggy": "boggy",
      "bolls": "bolls",
      "bonny": "bonny",
      "boobs": "boobs",
      "boong": "boong",
      "boons": "boons",
      "bossy": "bossy",
      "brill": "brill",
      "bubba": "bubba",
      "buffo": "buffo",
      "bulla": "bulla",
      "burro": "burro",
      "burry": "burry",
      "butte": "butte",
      "butty": "butty",
      "cabby": "cabby",
      "calla": "calla",
      "canna": "canna",
      "cella": "cella",
      "cello": "cello",
      "charr": "charr",
      "cheep": "cheep",
      "chirr": "chirr",
      "chook": "chook",
      "chuff": "chuff",
      "churr": "churr",
      "cirri": "cirri",
      "cleek": "cleek",
      "clvii": "clvii",
      "clxii": "clxii",
      "cocci": "cocci",
      "colly": "colly",
      "conns": "conns",
      "cooee": "cooee",
      "coomb": "coomb",
      "coops": "coops",
      "coots": "coots",
      "cotta": "cotta",
      "craal": "craal",
      "creel": "creel",
      "cress": "cress",
      "cubby": "cubby",
      "cuddy": "cuddy",
      "culls": "culls",
      "cully": "cully",
      "cuppa": "cuppa",
      "cutty": "cutty",
      "daffy": "daffy",
      "dding": "dding",
      "deeps": "deeps",
      "dekko": "dekko",
      "dells": "dells",
      "dills": "dills",
      "dilly": "dilly",
      "divvy": "divvy",
      "dobby": "dobby",
      "doggo": "doggo",
      "doggy": "doggy",
      "dolly": "dolly",
      "donee": "donee",
      "donna": "donna",
      "doozy": "doozy",
      "dotty": "dotty",
      "draff": "draff",
      "droll": "droll",
      "drool": "drool",
      "dulls": "dulls",
      "dully": "dully",
      "dunno": "dunno",
      "duppy": "duppy",
      "durra": "durra",
      "dweeb": "dweeb",
      "egger": "egger",
      "emmer": "emmer",
      "emmet": "emmet",
      "epees": "epees",
      "faddy": "faddy",
      "feeze": "feeze",
      "fells": "fells",
      "felly": "felly",
      "fenny": "fenny",
      "feoff": "feoff",
      "finny": "finny",
      "firry": "firry",
      "fizzy": "fizzy",
      "fleer": "fleer",
      "floss": "floss",
      "foots": "foots",
      "footy": "footy",
      "fossa": "fossa",
      "fosse": "fosse",
      "frizz": "frizz",
      "fuggy": "fuggy",
      "fulls": "fulls",
      "fusee": "fusee",
      "gabby": "gabby",
      "gaffe": "gaffe",
      "gammy": "gammy",
      "gappy": "gappy",
      "gassy": "gassy",
      "geeky": "geeky",
      "geest": "geest",
      "gemma": "gemma",
      "genii": "genii",
      "gesso": "gesso",
      "ghees": "ghees",
      "ghyll": "ghyll",
      "gills": "gills",
      "ginny": "ginny",
      "gleet": "gleet",
      "gonna": "gonna",
      "gooks": "gooks",
      "goosy": "goosy",
      "gotta": "gotta",
      "gulls": "gulls",
      "gumma": "gumma",
      "guppy": "guppy",
      "gussy": "gussy",
      "gutta": "gutta",
      "gutty": "gutty",
      "hajji": "hajji",
      "hammy": "hammy",
      "hells": "hells",
      "henna": "henna",
      "hinny": "hinny",
      "hippo": "hippo",
      "hippy": "hippy",
      "hokku": "hokku",
      "holly": "holly",
      "hooey": "hooey",
      "hooky": "hooky",
      "huffy": "huffy",
      "hulls": "hulls",
      "hussy": "hussy",
      "illus": "illus",
      "immix": "immix",
      "innit": "innit",
      "issei": "issei",
      "jaggy": "jaggy",
      "jammy": "jammy",
      "jeeps": "jeeps",
      "jello": "jello",
      "jells": "jells",
      "jimmy": "jimmy",
      "jinni": "jinni",
      "jutty": "jutty",
      "kappa": "kappa",
      "keels": "keels",
      "keens": "keens",
      "kelly": "kelly",
      "kiddo": "kiddo",
      "kloof": "kloof",
      "kneed": "kneed",
      "knott": "knott",
      "kraal": "kraal",
      "krill": "krill",
      "kroon": "kroon",
      "kvass": "kvass",
      "latte": "latte",
      "leeks": "leeks",
      "leers": "leers",
      "lemma": "lemma",
      "lippy": "lippy",
      "llano": "llano",
      "loess": "loess",
      "loggy": "loggy",
      "lolls": "lolls",
      "lolly": "lolly",
      "looby": "looby",
      "loons": "loons",
      "loots": "loots",
      "loppy": "loppy",
      "lorry": "lorry",
      "lotto": "lotto",
      "luffa": "luffa",
      "lxvii": "lxvii",
      "lyssa": "lyssa",
      "lytta": "lytta",
      "mammy": "mammy",
      "massy": "massy",
      "middy": "middy",
      "miffy": "miffy",
      "moggy": "moggy",
      "molls": "molls",
      "molly": "molly",
      "mommy": "mommy",
      "mooch": "mooch",
      "mooed": "mooed",
      "moony": "moony",
      "moose": "moose",
      "moots": "moots",
      "mossy": "mossy",
      "motte": "motte",
      "mulla": "mulla",
      "murre": "murre",
      "mussy": "mussy",
      "muzzy": "muzzy",
      "myall": "myall",
      "nappe": "nappe",
      "nappy": "nappy",
      "navvy": "navvy",
      "nelly": "nelly",
      "ngwee": "ngwee",
      "niffy": "niffy",
      "nilly": "nilly",
      "ninny": "ninny",
      "nippy": "nippy",
      "nitty": "nitty",
      "nobby": "nobby",
      "noddy": "noddy",
      "nooky": "nooky",
      "noons": "noons",
      "nubby": "nubby",
      "nulls": "nulls",
      "occas": "occas",
      "odder": "odder",
      "offal": "offal",
      "ogeed": "ogeed",
      "ollas": "ollas",
      "oohed": "oohed",
      "ootid": "ootid",
      "orris": "orris",
      "ottar": "ottar",
      "outta": "outta",
      "paddy": "paddy",
      "palls": "palls",
      "pally": "pally",
      "panne": "panne",
      "pappy": "pappy",
      "patty": "patty",
      "payee": "payee",
      "peeks": "peeks",
      "peens": "peens",
      "peeve": "peeve",
      "penne": "penne",
      "pewee": "pewee",
      "piggy": "piggy",
      "piing": "piing",
      "pinna": "pinna",
      "pinny": "pinny",
      "pitta": "pitta",
      "poddy": "poddy",
      "pommy": "pommy",
      "poods": "poods",
      "pooed": "pooed",
      "poofs": "poofs",
      "poohs": "poohs",
      "pooka": "pooka",
      "poons": "poons",
      "poops": "poops",
      "poppa": "poppa",
      "potto": "potto",
      "preen": "preen",
      "pukka": "pukka",
      "putto": "putto",
      "pzazz": "pzazz",
      "quaff": "quaff",
      "quass": "quass",
      "quiff": "quiff",
      "radii": "radii",
      "ragga": "ragga",
      "ranee": "ranee",
      "razee": "razee",
      "recce": "recce",
      "reeks": "reeks",
      "reeky": "reeky",
      "reels": "reels",
      "reest": "reest",
      "reeve": "reeve",
      "repps": "repps",
      "rille": "rille",
      "rills": "rills",
      "roods": "roods",
      "rooks": "rooks",
      "rooky": "rooky",
      "roose": "roose",
      "russe": "russe",
      "rutty": "rutty",
      "saggy": "saggy",
      "sappy": "sappy",
      "scoot": "scoot",
      "scree": "scree",
      "scull": "scull",
      "secco": "secco",
      "seels": "seels",
      "seeps": "seeps",
      "selle": "selle",
      "senna": "senna",
      "setts": "setts",
      "shirr": "shirr",
      "shool": "shool",
      "shoos": "shoos",
      "sills": "sills",
      "sissy": "sissy",
      "skirr": "skirr",
      "sluff": "sluff",
      "snood": "snood",
      "snook": "snook",
      "snoot": "snoot",
      "sooth": "sooth",
      "soppy": "soppy",
      "spall": "spall",
      "spiff": "spiff",
      "spool": "spool",
      "spoor": "spoor",
      "stacc": "stacc",
      "stook": "stook",
      "stoss": "stoss",
      "stull": "stull",
      "sully": "sully",
      "summa": "summa",
      "suppl": "suppl",
      "surra": "surra",
      "swill": "swill",
      "swizz": "swizz",
      "sycee": "sycee",
      "tammy": "tammy",
      "tasse": "tasse",
      "tatty": "tatty",
      "tazza": "tazza",
      "teeny": "teeny",
      "telly": "telly",
      "tenne": "tenne",
      "tenno": "tenno",
      "tepee": "tepee",
      "thees": "thees",
      "thill": "thill",
      "tills": "tills",
      "titty": "titty",
      "tizzy": "tizzy",
      "toddy": "toddy",
      "tolly": "tolly",
      "tonne": "tonne",
      "tooke": "tooke",
      "toots": "toots",
      "topee": "topee",
      "torii": "torii",
      "trass": "trass",
      "treed": "treed",
      "treen": "treen",
      "tress": "tress",
      "troll": "troll",
      "trull": "trull",
      "truss": "truss",
      "tubby": "tubby",
      "tulle": "tulle",
      "tunny": "tunny",
      "tutti": "tutti",
      "tutty": "tutty",
      "tween": "tween",
      "twill": "twill",
      "udder": "udder",
      "veeps": "veeps",
      "veery": "veery",
      "villi": "villi",
      "vitta": "vitta",
      "wahoo": "wahoo",
      "wally": "wally",
      "wanna": "wanna",
      "wazoo": "wazoo",
      "webby": "webby",
      "weedy": "weedy",
      "weens": "weens",
      "weeny": "weeny",
      "weeps": "weeps",
      "weepy": "weepy",
      "weest": "weest",
      "welly": "welly",
      "wheen": "wheen",
      "wirra": "wirra",
      "woody": "woody",
      "wooer": "wooer",
      "woofs": "woofs",
      "wools": "wools",
      "woops": "woops",
      "wussy": "wussy",
      "xcvii": "xcvii",
      "xviii": "xviii",
      "xxiii": "xxiii",
      "xxvii": "xxvii",
      "xxxii": "xxxii",
      "xxxiv": "xxxiv",
      "xxxix": "xxxix",
      "xxxvi": "xxxvi",
      "yahoo": "yahoo",
      "yakka": "yakka",
      "yappy": "yappy",
      "yobbo": "yobbo",
      "yukky": "yukky",
      "zappy": "zappy",
      "zippo": "zippo",
      "zippy": "zippy",
      "zooid": "zooid"
    }
  },
  "158": {
    "title": "Name an English word ending in LESS (6 to 9 letters)",
    "answers": {
      "armless": "armless",
      "artless": "artless",
      "aweless": "aweless",
      "backless": "backless",
      "beardless": "beardless",
      "blameless": "blameless",
      "bodiless": "bodiless",
      "boneless": "boneless",
      "bootless": "bootless",
      "brainless": "brainless",
      "brakeless": "brakeless",
      "braless": "braless",
      "brandless": "brandless",
      "briefless": "briefless",
      "brimless": "brimless",
      "causeless": "causeless",
      "charmless": "charmless",
      "cheerless": "cheerless",
      "chinless": "chinless",
      "costless": "costless",
      "crestless": "crestless",
      "cureless": "cureless",
      "dateless": "dateless",
      "dauntless": "dauntless",
      "deathless": "deathless",
      "dreamless": "dreamless",
      "ductless": "ductless",
      "dustless": "dustless",
      "earless": "earless",
      "echoless": "echoless",
      "edgeless": "edgeless",
      "egoless": "egoless",
      "errorless": "errorless",
      "eyeless": "eyeless",
      "fadeless": "fadeless",
      "faithless": "faithless",
      "fatless": "fatless",
      "faultless": "faultless",
      "fireless": "fireless",
      "fleshless": "fleshless",
      "footless": "footless",
      "forceless": "forceless",
      "formless": "formless",
      "gainless": "gainless",
      "glassless": "glassless",
      "goalless": "goalless",
      "gormless": "gormless",
      "graceless": "graceless",
      "gutless": "gutless",
      "handless": "handless",
      "heedless": "heedless",
      "heelless": "heelless",
      "hornless": "hornless",
      "horseless": "horseless",
      "houseless": "houseless",
      "hurtless": "hurtless",
      "jawless": "jawless",
      "jointless": "jointless",
      "joyless": "joyless",
      "kindless": "kindless",
      "kingless": "kingless",
      "leafless": "leafless",
      "lidless": "lidless",
      "lightless": "lightless",
      "limbless": "limbless",
      "linerless": "linerless",
      "lossless": "lossless",
      "massless": "massless",
      "matchless": "matchless",
      "mirthless": "mirthless",
      "moneyless": "moneyless",
      "moonless": "moonless",
      "napless": "napless",
      "natheless": "natheless",
      "nerveless": "nerveless",
      "noiseless": "noiseless",
      "orderless": "orderless",
      "pathless": "pathless",
      "pileless": "pileless",
      "pilotless": "pilotless",
      "pithless": "pithless",
      "pluckless": "pluckless",
      "rainless": "rainless",
      "rayless": "rayless",
      "riderless": "riderless",
      "rimless": "rimless",
      "roofless": "roofless",
      "runless": "runless",
      "sapless": "sapless",
      "sateless": "sateless",
      "savorless": "savorless",
      "scaleless": "scaleless",
      "scentless": "scentless",
      "seedless": "seedless",
      "sexless": "sexless",
      "shadeless": "shadeless",
      "shirtless": "shirtless",
      "shoeless": "shoeless",
      "shoreless": "shoreless",
      "sightless": "sightless",
      "sinless": "sinless",
      "soundless": "soundless",
      "spaceless": "spaceless",
      "spinless": "spinless",
      "starless": "starless",
      "stemless": "stemless",
      "stoneless": "stoneless",
      "strapless": "strapless",
      "sugarless": "sugarless",
      "sunless": "sunless",
      "tailless": "tailless",
      "taintless": "taintless",
      "tameless": "tameless",
      "tearless": "tearless",
      "termless": "termless",
      "thewless": "thewless",
      "tideless": "tideless",
      "toneless": "toneless",
      "traceless": "traceless",
      "trackless": "trackless",
      "trustless": "trustless",
      "tubeless": "tubeless",
      "tuneless": "tuneless",
      "valveless": "valveless",
      "viewless": "viewless",
      "vigorless": "vigorless",
      "voteless": "voteless",
      "wakeless": "wakeless",
      "warless": "warless",
      "waterless": "waterless",
      "wayless": "wayless",
      "weariless": "weariless",
      "weedless": "weedless",
      "wheelless": "wheelless",
      "wifeless": "wifeless",
      "windless": "windless",
      "wingless": "wingless"
    }
  },
  "159": {
    "title": "Name an English word ending in TION (6 to 8 letters)",
    "answers": {
      "ablution": "ablution",
      "adaption": "adaption",
      "aeration": "aeration",
      "agnation": "agnation",
      "cation": "cation",
      "coaction": "coaction",
      "coition": "coition",
      "conation": "conation",
      "cooption": "cooption",
      "curation": "curation",
      "deration": "deration",
      "dotation": "dotation",
      "eduction": "eduction",
      "egestion": "egestion",
      "elution": "elution",
      "evection": "evection",
      "eviction": "eviction",
      "exaction": "exaction",
      "fetation": "fetation",
      "flection": "flection",
      "gelation": "gelation",
      "halation": "halation",
      "himation": "himation",
      "ideation": "ideation",
      "illation": "illation",
      "lavation": "lavation",
      "laxation": "laxation",
      "lection": "lection",
      "legation": "legation",
      "libation": "libation",
      "lobation": "lobation",
      "locution": "locution",
      "lunation": "lunation",
      "luxation": "luxation",
      "monition": "monition",
      "natation": "natation",
      "novation": "novation",
      "nutation": "nutation",
      "oblation": "oblation",
      "paction": "paction",
      "potation": "potation",
      "remotion": "remotion",
      "rogation": "rogation",
      "ruction": "ruction",
      "sorption": "sorption",
      "sumption": "sumption",
      "taction": "taction",
      "unction": "unction",
      "venation": "venation",
      "vexation": "vexation",
      "volution": "volution",
      "zonation": "zonation"
    }
  }
});
