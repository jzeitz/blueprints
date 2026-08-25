# 9 UML sequence diagrams

Class diagrams are the bread-and-butter of UML. They depict the static features of software systems: the classes, methods, and associations that connect them. Complementary to class diagrams are another type of UML artifact[^36] called **sequence diagrams**. They show the *dynamic* interrelations between objects as a system’s code executes.

Each sequence diagram depicts one scenario, or flow through the system. Unlike a class diagram, which is sort of “always true” and shows all the permanent and unvarying features of the program in question, every sequence diagram shows its own path: its own thread of execution in a particular, hypothetical scenario. After all, nearly every time you run a program, something different happens, either because the user makes different choices, network and system latencies cause various tasks to end at different times, or a random number generator is involved. A sequence diagram selects just *one* possible outcome and highlights it start-to-finish so that an example of how the classes are intended to interact is unveiled.

I think of a sequence diagram as a “sounding” in the nautical sense. In ancient times, ship captains who suspected they were approaching land would test how deep the water was by probing it with a sounding line. Modern ships do the equivalent with sonar. A sounding is an exploratory investigation down one possible path through the water’s depths to see what’s below. One sounding doesn’t tell you everything about the whole region’s topography, but it tells you a great deal about the specific area you’re in. And if you perform several soundings, you can combine the clues you obtain from each one to build a mental picture of a wider section of the ocean floor. A programmer can do the same by learning from several different sequence diagrams, each of which tells a different story.

Sequence diagrams are designed to be perused in conjunction with their corresponding class diagrams. I always tell students: “when you look at a sequence diagram, only look at it with one eyeball; keep the other eyeball on the class diagram.” As we’ll see, both diagrams have to be “in sync” with each other, since information presented on one must be compatible with what’s on the other.

<a id="going-backwards" name="going-backwards"></a>

[^36]: By the way, the term **artifact** in software engineering means “a document, diagram, computer program, or some other tangible deliverable that results from carrying out a development activity.” The measurable progress a development team makes consists of the various artifacts they produce along the way.

## 9.1 Going backwards

**Reverse-engineering a sequence diagram from code**

Flip back to Figure [6.14](#fig-fullClassDiag) from chapter [6](#ch-classDiags) (p. ). This is our baseball simulator example. Keep your finger in this page for reference as you follow along in this section.

We’re going to begin our “sounding” through this program by starting in the `Simulator` class’s `.printAllStars()` method. Its job is to print out the names of the teams and their all-time greatest hitters, like this:

```
NY Yankees - Babe Ruth (3)
  St. Louis Cardinals - Stan Musial (6)
  NY Giants - Willie Mays (24)
  Milwaukee Braves - Hank Aaron (44)
  Boston Red Sox - Ted Williams (9)
  ...
```

The story told by a sequence diagram has to begin somewhere; this is sometimes, but not always, in `main()`. Here we pick up the action in `.printAllStars()`. Let’s say the code for it looked like this:

```
class Simulator {
    ...
    public void printAllStars() {
        int numTeams = this.teams.size();
        for (int i=0; i<numTeams; i++) {
            Team nextTeam = this.teams.get(i);
            System.out.println(nextTeam + " - " +
                nextTeam.getBestHitter());
        }
    }
}
```

Normally, we *start* with a UML design and then write the code to implement it; but here, we’re going to reverse-engineer the UML sequence diagram *from* the code. This is because so far you’ve seen a lot more code than sequence diagrams in your life, and I think you’ll better understand how sequence diagrams work if I show it to you this way first. (In the next section we’ll go the other way.)

<figure id="fig-baseballSeqDiag">
  <a id="fig-baseballSeqDiag" name="fig-baseballSeqDiag"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/baseballSeqDiag.png" alt="A sequence diagram: Baseball example." width="880" /></p>
  <figcaption><strong>Figure 9.1: </strong>A sequence diagram: Baseball example.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="sequence-diagram-features" name="sequence-diagram-features"></a>

### 9.1.1 Sequence diagram features

Now look at the enormous diagram in Figure [9.1](#fig-baseballSeqDiag). To get your bearings, note these two important aspects of sequence diagrams:

<div class="compactitem">

The ***objects*** (and occasionally classes) that participate in this scenario ***appear across the top*** of the diagram. There is no inherent meaning to the order in which they appear, but often objects that are involved earlier in the code path are on the left side.

The dashed line that extends down the page from each box “goes with” that object. Horizontal arrows that originate from (or point to) that line are methods that object calls (or that are called on it).

***Time goes down.*** In other words, as the code path executes in time, we move progressively further down the page.

</div>

<a id="what-the-arrows-mean" name="what-the-arrows-mean"></a>

### 9.1.2 What the arrows mean

So we begin by looking at the upper-left corner, where the top-most arrow goes from the “`:Simulator`” box to the “`teams:ArrayList`” box, and is labeled “`size()`”. As I’m sure you can guess, this corresponds to the line of code: “`int numTeams = teams.size();`” which is the first thing we do in `.printAllStars()`.

 Here’s how you interpret *any* arrow on a sequence diagram:

<div class="compactenum">

Every horizontal arrow is a method call. (Important: method calls are the *only* part of the code that can be shown on a sequence diagram.)

The vertical dashed line where the arrow *starts* is the object that makes that call. (In other words, if an arrow starts from a “:Person” box, then somewhere in a method of the `Person` class we can expect to find this method being called.)

The vertical dashed line where the arrow *ends* is the object on which the method is *being* called. (In other words, if an arrow ends on a “:Book” box, then we’re calling the method on that `Book` object.)

The writing on the arrow is the name of the method being called, plus any parameters.

</div>

So, that first arrow in Figure [9.1](#fig-baseballSeqDiag) means:

<div class="center">

|  |  |
|:---|:---|
|  | “Somewhere in a method of the `Simulator` class, we’re calling `.size()` on an `ArrayList` object named `teams`.” |

</div>

(Before you go on, read that sentence, and stare at that arrow, several times and make sure you’re absolutely certain of every detail. This one key idea is the secret to understanding sequence diagrams.)

Notice that the arrow terminates on the top of a skinny box that extends a centimeter or so down the `teams:ArrayList`’s vertical dashed line. This skinny box represents *the time during which the program is “in” the `.size()` method.* It’s not actually intended to specify a duration of time (as in “the `.size()` method will take 1.4 milliseconds to complete”) but rather the-fact-that-it’s-being-executed at all. In a moment, we’ll see that these skinny boxes can be (much) taller if we want our sequence diagram to show detail about what happens *inside* that method.

<a id="following-the-flow" name="following-the-flow"></a>

### 9.1.3 Following the flow

Okay. Let’s continue down the diagram and see the rest of the action unfolding. Keep your finger on Figure [9.1](#fig-baseballSeqDiag) as we go so you don’t lose your place.

1.  The dashed vertical line pointing left with a “28” written on it is the *return value*. In this particular scenario, apparently there are 28 teams (*i.e.*, 28 entries in the `ArrayList`).

2.  The next call is to `.get()` the first entry in the list. Observe how the line says literally “`.get(0)`” whereas the code has “`.get(i)`”, with `i` being a loop variable. This is perfectly fine. It means that as the code executes, the call to `ArrayList.get()` is effectively passed the value `0` as an argument the first time it’s called, which is of course true. *The fact that a loop is required is implicit.* The designer, who created this sequence diagram, isn’t spelling out details like “use a loop here” for the programmer. Instead, she’s illustrating the intended pattern of method calls between objects – the programmer will infer the need for loops, local variables, *etc.*

3.  The dashed “return value” line is blank. That’s okay too: it means the designer didn’t bother to specify a name for it. (Get used to design diagrams containing differing levels of information in different places.)

4.  Then `.toString()` is called on the returned `Team` object. Why? Because we’re `System.out.println()`’ing it, and as you’ll recall from p. , the `.toString()` method is automatically invoked for any object that tries to be “printed.” So even though our code doesn’t explicitly say “`.toString()`” in it, the method is nevertheless called, and is thus dutifully shown on the sequence diagram.

5.  Now pay close attention. Notice that the `.toString()` arrow isn’t followed by a dashed return value arrow right away. Instead, the skinny box extends down the page an inch or more. This is because *we’re showing what’s happening inside `.toString()`*. In this case, there are two bendy arrows going from the `nextTeam:Team` line *back to itself*. These mean that the methods `.getCity()` and `.getMascot()` are being called by the `Team` object *on itself*. This may disorient you at first, but of course there’s nothing really strange about an object calling a method on itself. After all, our `Team.toString()` method looks like this:

    ```
    public class Team {
        ...
        public String toString() {
            return this.getCity() + " " + this.getMascot();
        }
        ...
        private String getCity() { return this.city; }
        private String getMascot() { return this.mascot; }
    }
    ```

    Calling a method on “`this`” is exactly what’s indicated by those bendy arrows.

6.  Now, finally, we get our dashed arrow back to “`:Simulator`”, with a return value of “`NY Yankees`”. The control flow thus transfers from `.toString()` back to `.printAllStars()`.

7.  Next up is the `.bestHitter()` method, called later on in that same `.println()` call. This commences an even longer skinny box, because `.bestHitter()` has a lot to do. Here it is:

    ```
    ...
        private Ballplayer bestHitter() {
            int numPlayers = this.roster.size();
            Ballplayer best = this.roster.get(0);
            for (int i=0; i<numPlayers; i++) {
                Ballplayer b = this.roster.get(i);
                if (b.getBattingAvg() > best.getBattingAvg()) {
                    best = b;
                }
            }
            return best;
        }
    }
    ```

    You can see that after getting the size of the roster (in this case, only two players since this is a long enough example as it is!) we get each `Ballplayer` in turn, ask for his batting average, and compare it to our “best so far” in a typical find-the-max-element type of loop.

    All of this is faithfully represented in the sequence diagram. First, the `Team` object calls `.size()` (and gets “2” back). Then it calls `.get(0)` (and gets back a player; let’s say Babe Ruth), and then calls `.getBattingAvg()` on it (getting the number .342, a jaw-dropping lifetime average, especially for a power hitter). A moment later, it does the same with the second player (say, Joe Dimaggio) and gets his average (still amazing, but “only” .325) for comparison.

8.  More detail is shown inside the calls. That code looks like this:

    ```
    public class Ballplayer {
        ...
        public double getBattingAvg() {
            return ((double) this.getNumHits()) / this.getNumAtBats();
        }
        private int getNumHits() { return this.numHits; }
        private int getNumAtBats() { return this.numABs; }
        ...
    }
    ```

    and makes two “self-calls” to get this `Ballplayer`’s two relevant statistics. Those calls are again shown as bendy loops.

9.  Finally, the `Team` returns its best hitter (Babe Ruth in this scenario) back to the `Simulator`, which again calls `.toString()` implicitly, this time on the `Ballplayer` object. That method returns the name of the ballplayer and his uniform number, formatted nicely, for `Simulator.printAllStars()` to print.

<a id="coming-up-for-air" name="coming-up-for-air"></a>

### 9.1.4 Coming up for air

That was a long journey through the weeds, because that sequence diagram contained a boatload of stuff. In fact, one of the big takeaways here is that *a sequence diagram contains a ton of information about how to write the code.*

A sequence diagram omits programming-specific details like whether to create local variables and what to call them; whether you need a loop and what type of loop you might choose; what the exact formula is for a computation, or the logic to test for a condition; *etc.* But it does present you with a silver platter that says which objects of which types are intended to call which methods on which other objects, and in what sequence.

In practice, I’d estimate that this works out to be about 70% or so of the decisions the programmer would otherwise have to make. What a windfall!

Before we move to our second example, let me tell you the two most common errors I see among students trying to interpret (or create) sequence diagrams:

1.  **Misinterpreting what the arrowhead-side of the arrow means.** Each arrow points to a line which represents *the object on which the method is being called.* There’s a great way to sanity check this: make sure that the class (for whatever type of object the arrow is pointing to) actually has a method of that name!

    Figure [9.2](#fig-rightWrongSeqDiag) shows some common mistakes. Neither of the top two sequence diagram fragments can possibly be correct, because they show an `.add()` method being called on a `Review` object. Now I ask you: look at the class diagram – do you see an `.add()` method on the `Review` class? Nope. That means that right away, without even thinking any further, you can rule out the top two sequence diagram attempts in that figure.

    The bottom two versions pass this test, because in those diagram `.add()` is being called on a *`Movie`* object, which does indeed have an `.add()` method.

    <figure id="fig-rightWrongSeqDiag">
      <a id="fig-rightWrongSeqDiag" name="fig-rightWrongSeqDiag"></a>
      <p><img src="https://github.com/jzeitz/blueprints/raw/main/rightWrongSeqDiag.svg" alt="Many wrong ways to draw the sequence diagram arrow...and one right way." width="720" /></p>
      <figcaption><strong>Figure 9.2: </strong>Many wrong ways to draw the sequence diagram arrow...and one right way.</figcaption>
    </figure>
    <p>&nbsp;</p>

2.  **Misinterpreting what the non-arrowhead-side of the arrow means.** Each arrow originates from a line which represents *the object whose code is making the method call* (on a different object, normally).

    To sanity check this, we can’t look at the class diagram alone. We have to think about what the code looks like. Suppose this were the case:

    ```
    class Editor {
        ...
        public void approve(Review r, Movie m) {
            ...
            m.add(r);
        }
    }
    ```

    Even before we saw this code snippet, we already knew that `.add()` would be called on a `Movie` object (and passed a `Review` object as an argument) because that’s in line with the class diagram. But what we learn now is *where* that line of code exists. Is it written in a method of the `Review` class? Or the `Movie` class? Nope – it’s in the `.approve()` method *of the `Editor` class.* That tells us that the *bottom* of the four sequence diagrams in Figure [9.2](#fig-rightWrongSeqDiag) is the correct one. The third one shows a *`Review`* making the method call, but if that were the case, the “`m.add(r)`” line would be somewhere in `Review.java`.

<a id="going-forwards" name="going-forwards"></a>

## 9.2 Going forwards

**Using a sequence diagram to guide the implementation**

Now normally we won’t be drawing a sequence diagram after we’ve written the code, although that does actually happen sometimes, like when we want to illustrate the behavior of a system to a new member of our programming team. (It’s usually easier for them to see the diagram at a glance than it is for them to wade through a bunch of code and try to make sense of it.)

We’ll now *start* with a design (both class and sequence diagram), and see what we can infer about what the code to implement it should look like. Figures [9.3](#fig-playlistClassDiag) and [9.4](#fig-playlistSeq) give the design, which you are encouraged to study in detail.

<figure id="fig-playlistClassDiag">
  <a id="fig-playlistClassDiag" name="fig-playlistClassDiag"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/playlistClassDiag.svg" alt="The playlist program’s class diagram." width="880" /></p>
  <figcaption><strong>Figure 9.3: </strong>The playlist program’s class diagram.</figcaption>
</figure>
<p>&nbsp;</p>

<figure id="fig-playlistSeq">
  <a id="fig-playlistSeq" name="fig-playlistSeq"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/playlistSeq.png" alt="One of the playlist program’s sequence diagrams." width="880" /></p>
  <figcaption><strong>Figure 9.4: </strong>One of the playlist program’s sequence diagrams.</figcaption>
</figure>
<p>&nbsp;</p>

Here are some things we can read right off the sequence diagram (starting at the top):

1.  Something in the `TunesMgr` class will call `.instance()` on the `PlaylistFactory` class. (Notice that the second box from the left is missing a colon, so it must represent the *class* `PlaylistFactory` rather than an object of that type.) Since we’re calling `.instance()` on a class rather than an object, it had better be `static`; and when we look at the class diagram, happily it is.

    Furthermore, we can easily guess *which* `TunesMgr` method is making that method call, since there’s only one listed for it: `main()`. After calling `.instance()` on the class, it looks like it calls `.genSampleList("pop")` on the object. Putting it all together, we can surmise that this code should appear in our `TunesMgr.java` file:

    ```
    class TunesMgr {
        public static void main(String args[]) {
            PlaylistFactory pf = PlaylistFactory.instance();
            Playlist p = pf.genSampleList("pop");
            ...to be continued...
        }
    }
    ```

    All we had to figure out for ourselves was to store the return values in variables, which seemed like a good idea.

2.  Switching scenes to the `PlaylistFactory`, we get a good sense of the innards of its `.genSampleList()` method. The first couple of arrows coming out of `:PlaylistFactory` say “new”, which as you may guess indicates an *instantiation* and a constructor invocation. In the first case, we’re instantiating a new `Playlist` object. Apparently the constructor for `Playlist` doesn’t take any arguments (or the sequence diagram author didn’t bother specifying any). The `Song` object we instantiate next, on the other hand, takes a slew of arguments: a song title, artist, and filename.

    After creating this new `Song`, we `.add()` it to the `Playlist`. We then do the same for another `Song`. In sum, here’s the kind of thing that `.getSampleList()` must contain:

    ```
    class PlaylistFactory {
        ...
        Playlist genSampleList(String genre) {
            ...
            Playlist pl = new Playlist();
            Song s1 = new Song("Bad Blood", "Swift", "badBlood.mp3");
            pl.add(s1);
            Song s2 = new Song("Roar", "Perry", "roar.mp3");
            pl.add(s2);
    		...
            return pl;
        }
        ...
    }
    ```

    Now lest we be too hasty, let’s step back for a moment. The above code might well not *literally* be in `.getSampleList()`; after all, it refers to specific, hardcoded songs. It also doesn’t take into account the value of `genre`; presumably, if we passed “`rap`” or “`classical`” as the argument, we’d get a different song selection. So I’m not actually saying that you can read the code off the diagram without thinking. What the sequence diagram tells us, though, is good information about *what kinds of things will happen* in each method. One could imagine the real `.getSampleList()` reading song titles from a file or from an Internet source depending on the genre, for instance. Even in that case, though, all the sequence diagram essentials would be the same: we’d be instantiating a new `Playlist` and `Song`s, adding the `Song`s to the list, *etc.*

3.  “Back to `main()`!” the sequence diagram announces. After returning the `Playlist` (which Figure [9.4](#fig-playlistSeq) suggests we call “`pl`”) our `main()` method commences calling three methods on it. We can thus further flesh out our main method as follows:

    ```
    class TunesMgr {
        public static void main(String args[]) {
            PlaylistFactory pf = PlaylistFactory.instance();
            Playlist p = pf.genSampleList("pop");

            p.shuffle();
            int num = p.getNumSongs();
            p.play();
        }
    }
    ```

    Nothing explicitly told us to save the `.getNumSongs()` return value in a variable, but we did it anyway. We’re also not told what specifically we would do with that information – perhaps display it for the user, or estimate the duration of the playlist based on it. At any rate, for now we’ll just save it and move on.

4.  Finally, calling `.play()` on the `Playlist` turns around and calls `.play()` on each of its `Song`s, not surprisingly. We can thus deduce something like:

    ```
    public class Song {
        ...
        private ArrayList<Song> songs;
        ...
        public void play() {
            for (Song s: songs) {
                s.play();
            }         
        }
        ...
    }
    ```

5.  As for *`Song`’s* `.play()` method[^37], it apparently involves calling its own `.genStream()` method, which in turn instantiates an `MP3Stream` object to do the actual playing. After this, it gets the Singleton `.instance()` from the `SettingsCenter` (note that arrows can go right-to-left on sequence diagrams in addition to left-to-right) and gets the user’s `"volume"` setting. Finally, it calls `.play()` on its `MP3Stream` to play at the correct volume. Putting it all together, we infer this sort of code:

    ```
    public class Song {
        ...
        public void play() {
            // ("0" means "start at the beginning of the song")
            MP3Stream s = this.genStream(0);  
            int vol = SettingsCenter.instance().getSetting("volume");
            s.play(vol);
        }
        ...
        public MP3Stream genStream(int pos) {
            ...
            return new MP3Stream(this.filename, pos);
        }
    }
    ```

    Here we choose to chain together the calls to `.instance()` and `.getSetting()` rather than saving the `SettingsCenter` instance to a variable. This is programmer’s discretion.

Many challenges and questions still remain: how exactly do we go about generating sample playlists based on genre? What algorithm will `.shuffle()` use? Do we play all the songs in a row, back to back, or do we insert a few seconds of silence in between? How exactly does the `MP3Stream` read the bytes off the disk and send them to the audio speakers? *Etc.* These are important decisions, every bit as important as what kind of wood and nails to use for each wall we frame.

But the class diagrams and sequence diagrams have given us a tour of the whole house as it was envisioned by the architect. We now have a framework into which all the little decisions can be fit. And that’s the first step towards an elegant and maintainable program.

<a id="persistence-and-hydration" name="persistence-and-hydration"></a>

[^37]: Interestingly, note that there are *three* different methods called `.play()` in this design, on each of three different classes: `Playlist`, `Song`, and `MP3Stream`.

