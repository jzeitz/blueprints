# 4 Memory matters

This chapter is near and dear to my heart. The concepts here are vastly undertaught by computer science educators today, and yet they are at the epicenter of most intermediate students’ understanding (or misunderstanding). A failure to master this material slaps a hard ceiling on what you can accomplish as a programmer. Successfully mastering it is the key to the next level.

The key idea is that there are two ways of looking at a computer program. One is to look at the static lines of code as they are written on a screen or on paper. This is how novices think about programs: they look at the lines of code, and ask themselves whether lines need to be added, removed, changed, or moved.

The other way is to think about what happens to the computer’s **memory** as the program runs, and how its variables and structure change as the program unfolds. Whether they realize it or not, this is how all proficient programmers think. It turns out that **the “purpose” of almost any line of code is to change the contents of memory in a particular way.** The name of the game is recognizing what impact on memory each line of code has – and conversely, what line of code is required to make a particular change to memory.

<a id="memory-diagrams" name="memory-diagrams"></a>

## 4.1 Memory diagrams

The focal point of this chapter will be the **memory diagram**, which incorporates the UML object representations we discussed in section [3.2](#sec-UMLclasses). A memory diagram depicts the contents of the computer’s memory at a *snapshot in time.* At any given moment, as a program is running, you could say “Freeze!” and look at the memory diagram. You’d see the exact state of the system at that moment.

<a id="the-stack-and-the-heap" name="the-stack-and-the-heap"></a>

### 4.1.1 The stack and the heap

A program’s memory, it turns out, is divided into two realms with funny names: “**the stack**” and “**the heap**.” It is vital to understand the difference between the two, and which one is used for what. The stack contains **statically-allocated**, and the heap **dynamically-allocated**, memory. We’ll unpack what all this means, but first let me show you a full list of differences:

|              **stack**               |              **heap**              |
|:------------------------------------:|:----------------------------------:|
|         statically-allocated         |       dynamically-allocated        |
|          holds named things          |        holds unnamed things        |
| holds primitive types and references |         holds objects[^19]         |
|     items have limited lifespan      | items have unlimited lifespan[^20] |

This is best understood by example, and in fact can be illustrated with just a small function:

```
void illustration() {
    int year = 2025;
    Car minivan = new Car("Toyota","Sienna");
}
```

This teensy function, when it runs, produces memory contents as depicted in Figure [4.1](#fig-stackHeap1). Let’s go through it carefully.

<figure id="fig-stackHeap1">
  <a id="fig-stackHeap1" name="fig-stackHeap1"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/stackHeap1.svg" alt="The stack and the heap." width="800" /></p>
  <figcaption><strong>Figure 4.1: </strong>The stack and the heap.</figcaption>
</figure>
<p>&nbsp;</p>

The first line of `illustration()` creates a simple integer variable and sets it equal to 2025. Since an `int` is a **primitive type**[^21], it is stored on the stack. “On” the stack should make you think of layering items vertically on a surface. Before this line of code executed, nothing existed in the program’s memory at all, so the stack was nothing but a bare floor (think of it as a horizontal line). Our first variable goes right on top of that floor.

There’s a ton packed into that second line of code, so hold on to your seats. The first thing to realize is that *it encompasses both stack and heap.* We have a named **reference variable** called `minivan`, which, as with all named things, goes on the stack (right on top of `year`). A “reference variable” means a variable that has the ability to reference (or “refer to,” or “point to”) an object. However, the object itself is created in the heap, because in Java that’s where all objects live. The word `new` is a “heap word”: using it is the only way to make an object at all, and therefore, the only way to make something on the heap. Finally, to carry out the equals sign (“`=`”) in that line of code, we draw an arrow from `minivan` to the object to indicate that’s what it’s currently referring to.

Okay, now a head-scratcher. Look at Figure [4.1](#fig-stackHeap1) again. What would you answer if I asked you, “what’s the *name* of that blue object?”

If you’re like 99% of novice programmers (including myself, long ago), you would confidently answer, “`minivan`. Its name is `minivan`.” That seems to make perfect sense. But unfortunately it is *wrong*. The truth is that *the object has no name.*

Again, you may think I’m being pedantic. Let me demonstrate why I’m not. Suppose we expanded our previous code with four more lines, as depicted in Figure [4.2](#fig-additionalCode). Study it carefully.

<figure id="fig:additionalCode">
<pre data-fontsize="\small" data-samepage="true" data-frame="single"><code>void illustration() {
    ...
    Car other = new Car(&quot;Ferrari&quot;,&quot;F355&quot;);
    Car t = minivan;
    minivan = other;
    other = t;
}</code></pre>
<figcaption>(Continuing the previous example.)</figcaption>
</figure>

Let’s deal with the first two of these lines. The first one creates a new reference variable called `other` on the stack, and points it to a brand new `Car` object (unrelated to our Toyota Sienna) in the heap. Notice that unlike with the stack, I didn’t carefully put the new `Car` exactly on top of the first one. Instead, I just threw it in there helter skelter. This is how the heap works, and in fact why it’s called a “heap”: it’s a disorganized mess of stuff that comes and goes in response to the program’s unpredictable needs. The stack is as tidy as the Library of Congress; the heap is a teenage boy’s room. Seems weird, but it turns out things have to be that way.

The second line creates a new stack variable called `t` but emphatically does *not* create a new `Car` object. Let that sink in deeply. Many programmers, upon seeing a line begin with “`Car t = ...` would naturally assume that line is making a new `Car`. But it’s actually only creating another variable that has the *potential* to refer to a `Car`. And in fact, after the equals sign, we do point it to a `Car`...but one of the ones we’ve already instantiated (namely, the Sienna).

The result of executing these two lines is shown in Figure [4.3](#fig-stackHeap2). Stare very carefully at that figure and mull over each box and line. We have four named variables, three of which are of type `Car`, and yet there are only *two* `Car` objects because we only executed two `new`’s. And two of our named variables – `t` and `minivan` – are pointing to *the same object*. This turns out to be okay. We’ll have multiple references to the same object all the time, and it’s entirely healthy. What’s critical not to miss is that `t` and `minivan` are not referring to identical copies of the `Car`, but literally *the same `Car`*. If we were to change the state of `t`’s `Car` by, say, increasing its odometer instance variable, `minivan` would instantly experience the same change. And that’s because they *are* the same.

<figure id="fig-stackHeap2">
  <a id="fig-stackHeap2" name="fig-stackHeap2"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/stackHeap2.svg" alt="After executing the first two lines of code Figure 4.2." width="800" /></p>
  <figcaption><strong>Figure 4.3: </strong>After executing the first two lines of code Figure <a
href="#fig-additionalCode">4.2</a>.</figcaption>
</figure>
<p>&nbsp;</p>

Okay, now the punchline of this whole example. I’m going to complete the bait-and-switch, just to prove I was correct back when I said “the name of that first blue box is *not* `minivan`.” Let’s do the *second* two lines of code in Figure [4.2](#fig-additionalCode):

```
...
    minivan = other;
    other = t;
```

The result of those two operations is to change what the `other` and `minivan` variables are pointing to. Memory now looks like Figure [4.4](#fig-stackHeap3). And so I ask you again: “what’s the *name* of that Toyota Sienna object?” I think you’ll agree that `minivan` is most certainly *not* its name. Two valid ways to refer to it are `t` and `other`, both of which point to it. But neither one is its name. Objects simply have no name.

Names are ephemeral, momentary: they’re only used temporarily so we can get at the stuff in the heap, which is ultimately what matters.

<figure id="fig-stackHeap3">
  <a id="fig-stackHeap3" name="fig-stackHeap3"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/stackHeap3.svg" alt="Finally, after executing the rest of code Figure 4.2." width="800" /></p>
  <figcaption><strong>Figure 4.4: </strong>Finally, after executing the rest of code Figure <a
href="#fig-additionalCode">4.2</a>.</figcaption>
</figure>
<p>&nbsp;</p>

Let me conclude this example by explaining what I meant earlier about “limited lifespans.” After executing the “`other = t;`” line, we are done with the function. It’s time to return control to whoever called `illustration()` in the first place. And at this point, all of our named variables – `t`, `other`, `minivan`, and even `year` – cease to exist. Their destiny was only to provide service during the time that `illustration()` was being executed.

But the stuff on the heap lives on after. Long after a function is completed, the objects it may have created or changed have a presence that will affect the behavior of other, future functions. In this case, since we weren’t passed any arguments and didn’t return anything, our Toyota and Ferrari *will* actually peacefully go away. But in general there are meaningful, long-term effects, and in the next section we’ll see an example in action.

Most methods are just like this. They create a few named variables so they can change the contents of the heap in some way, and then clean up their toys and return with the heap thus changed. That is their *raison d’etre*. It’s a short but happy life.

<a id="calling-functions" name="calling-functions"></a>

[^19]: This is true in Java, but C++ permits programmers to store objects on the *stack* as well as the heap. I will argue that’s universally dumb, and it’s a large part of what makes programming in C++ difficult: you have to account for that occurrence with a ton of tedious and error-prone bookkeeping.

[^20]: Not completely unlimited, but things on the heap stick around as long as they’re needed, rather than evaporating at the end of their current function.

[^21]: If you’ve never heard this lingo, a “primitive type” is one of the very basic lower-case Java variable types, like `int`, `double`, or `boolean`. Importantly, a primitive type is *not* an object.

## 4.2 Calling functions

One thing our previous example didn’t include was calling a function or method. In this section, we’ll see what happens to memory when we do this. There will probably be a few eye-openers for you.

First, take a look at our code listing (Figure [4.5](#fig-functionCode)). We’ll switch from an automotive domain to part of a baseball simulator.

<figure id="fig:functionCode">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>class Simulator {
    public static void main(String args[]) {
        int year = 2024;
        String greeting = &quot;Play ball!&quot;;
        Ballplayer oldGeezer;

        ArrayList yankees = buildDaTeam();
        int rosterSize = yankees.size();
    }

    static ArrayList buildDaTeam() {
        String name = &quot;Yankees&quot;;
        int year = 1927;
        ArrayList team = new ArrayList();

        Ballplayer ruth = new Ballplayer(&quot;Babe Ruth&quot;);
        ruth.setUni(3);
        ruth.setPos(&quot;OF&quot;);
        Ballplayer gehrig = new Ballplayer(&quot;Lou Gehrig&quot;);
        gehrig.setUni(4);
        gehrig.setPos(&quot;1B&quot;);
        Ballplayer babe = ruth;
        babe.setUni(3);       // (Pointless, as it turns out.)
        babe.setPos(&quot;OF&quot;);    // (Pointless, as it turns out.)
        team.add(babe);
        team.add(gehrig);
        team.add(ruth);
        
        return team;
    }
}</code></pre>
<figcaption>Some code that calls a function.</figcaption>
</figure>

Let’s see how the memory diagram emerges line-by-line in response to the code executing.

First, let’s execute the first three lines of `main()` and “Freeze!” the picture. The result of these lines is shown in Figure [4.6](#fig-bpStackHeap1). There are three new things here worth mentioning. First, notice that our `greeting` variable, although it is a `String`-with-a-capital-S and therefore an object, is shown on the *stack*, just like the `int year` is. The reason for this is that Strings are a kind of in-between case (between primitive types and objects) – they’re neither fish nor fowl. Technically they’re objects, but Java actually treats them somewhat specially, and even has an inline syntax to create what are actually instances, so it ends up making more sense to treat them as primitive types on the stack. That’s what we’ll always do with `String`s.

<figure id="fig-bpStackHeap1">
  <a id="fig-bpStackHeap1" name="fig-bpStackHeap1"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/bpStackHeap1.svg" alt="Memory contents after executing the first three lines of main()." /></p>
  <figcaption><strong>Figure 4.6: </strong>Memory contents after executing the first three lines of
<code>main()</code>.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="null-references-and-npes" name="null-references-and-npes"></a>

#### Null references and NPEs

The next new thing is that bizarre symbol next to `oldGeezer`. *Whazzat?* If you look at the code listing, you’ll see that we declare a variable of type `Ballplayer` named `oldGeezer`, but we never set it equal to a `new` instance, nor to anything else for that matter. This means that `oldGeezer`, which as you’ll recall is a “reference variable” (capable of referring to a `Ballplayer`) currently refers to *nothing*. In Java, this is called a **null reference** (or **null pointer**) and is indicated with the keyword `null`. In fact, this line of code has exactly the same effect as the one above:

```
Ballplayer oldGeezer = null;
```

Some people prefer to be explicit like this. I don’t care either way; just realize that at this point, if you attempted to call *any* method on `oldGeezer`, like:

```
Ballplayer oldGeezer = null;
    oldGeezer.strikeout();
```

you will then be hit with the most ubiquitous of all Java run-time errors, the **null-pointer exception** (or “**NPE**”):

```
Exception in thread "main" java.lang.NullPointerException
    at Simulator.main(Simulator.java:5)
```

This is quite reasonable behavior, if you think about it. What can Java do if you try to “call a method on an object” but there *is* no such object? It can only throw up its hands, which it does here.

Remember: an NPE means *you tried to call a method on an object, but the variable name you called it on wasn’t actually an object; it was* `null`. The way to diagnose an NPE is to look at the line number it gives you, and find the dot (“`.`”) (or dots) on that line. The variable or expression to the *left* of one of those dots is an uninitialized, null reference. Guaranteed.

<a id="stack-frames" name="stack-frames"></a>

#### Stack frames

The last new thing in Figure [4.6](#fig-bpStackHeap1) is easy to miss: it’s the word `main()` off on the left-hand side of the diagram. What this means is that *all the variables to the right of it “belong” to the `main()` function.* This group of variables, which goes with a particular call to a function[^22], is called a **stack frame**. The way a program works is this: every time a function is called, a new stack frame is “pushed” on top of the stack (above a horizontal line that we’ll draw.) While we’re in the function, *Java can only see the variables in that current stack frame.* The ones in `main()`’s stack frame, or any other stack frame for currently-in-progress functions, are safely nestled away to be resumed later, but they are not immediately available to the program.

This is exactly how it should be. If we call a function `foo()` from within a function `bar()`, control transfers to `foo()`. Now how could `foo()` possibly refer to `bar()`’s variables? Heck, whoever wrote the code for `foo()` didn’t even know it would be *called* from `bar()`! Any other function could have called it just as well, in which case `bar()`’s variables wouldn’t even exist. All we know for sure is that `foo()` was called from “somewhere,” and thus must work no matter what the context. If Java allowed us to talk about variables in another stack frame, our function would instantly become non-reusable; it would only make sense if called from some specific other function. And that defeats most of the purpose of even having a function.

Okay, now the big moment. We run this line:

```
ArrayList yankees = buildDaTeam();
```

which calls the `buildDaTeam()` function and transfers control to it.

Hang on to your hats. A lot happens here. First, a *new stack frame* is created, labeled `buildDaTeam()` in the diagram to carefully distinguish it from the other. Then, `buildDaTeam()` starts executing. Let’s do the first three lines. We create two new variables on the stack (a `String` and an `int`). One of these (`year`) has *the same name* as a variable that was declared down in `main()`. This is perfectly okay, and the two `year`s in fact have nothing whatsoever to do with each other. As long as `buildDaTeam()` has control, “`year`” means *the top year*, in `buildDaTeam()`’s stack frame.

In the third line, we create our first heap object of the entire program. It is created (as all objects are created) with the `new` keyword. This newly instantiated thing is an `ArrayList`, and we’ll draw it as indicated in Figure [4.7](#fig-bpStackHeap2). It has some `contents`, which is a zero-based, array-ish list of references, each of which has the potential to point to an object.[^23] Currently none of them do so, and therefore the diagram shows the `null` symbol for each.

Freeze! The program’s memory now looks like Figure [4.7](#fig-bpStackHeap2). Run your eyeballs over it and make sure you understand every box and line.

<figure id="fig-bpStackHeap2">
  <a id="fig-bpStackHeap2" name="fig-bpStackHeap2"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/bpStackHeap2.svg" alt="Memory contents after calling the function and executing the first three lines of buildDaTeam()." /></p>
  <figcaption><strong>Figure 4.7: </strong>Memory contents after calling the function and executing the first three
lines of <code>buildDaTeam()</code>.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="object-craziness" name="object-craziness"></a>

[^22]: Note carefully that a stack frame is associated with each ***call*** to a function, not each function. This may seem pedantic, and it is...until we consider **recursion**. A recursive function will call itself, which will call itself, which will call itself...many times. *Each call* to the function generates its own stack frame, which is separate from all the others. This is how recursive functions are able to work without clobbering the values of the variables contained in previous, still-active calls.

[^23]: You may be more used to seeing `ArrayList<Ballplayer>` instead of just plain `ArrayList`, which actually is a better choice. When we declare something as type “`ArrayList<Ballplayer>`” we’re saying “Java, please prevent me from storing anything in this `ArrayList` *except* `Ballplayer`s.” See section [8.3](#sec-generics) for more details.

#### Object craziness

Now for the next part of code listing [4.5](#fig-functionCode). These three lines:

```
...
        Ballplayer ruth = new Ballplayer("Babe Ruth");
        ruth.setUni(3);
        ruth.setPos("OF");
        ...
```

instantiate a new `Ballplayer` object (on the heap, of course) and set it to some initial values. You need a little imagination to envision what the `Ballplayer` class does in response to these method calls, but only a little: obviously it has a constructor that takes a `String` (the player’s full name) and a couple of accessor/mutator methods to set the player’s uniform number and position.

We then do the same sort of thing again, for another player:

```
...
        Ballplayer gehrig = new Ballplayer("Lou Gehrig");
        gehrig.setUni(4);
        gehrig.setPos("1B");
        ...
```

to get another one. Then, we do this:

```
...
        Ballplayer babe = ruth;
        babe.setUni(3);       // (Pointless, as it turns out.)
        babe.setPos("OF");    // (Pointless, as it turns out.)
        ...
```

which you know by now does *not* instantiate a new object. (After all, there’s no `new`.) Instead, the first line *points the new variable `babe` at the same object `ruth` is currently pointing to.* Get very, very comfortable with the idea that except for primitive types, “`=`” in Java does not do anything resembling a “copy” operation. It simply makes a reference variable refer to something else. So we now have three variables of type `Ballplayer`, but only *two* `Ballplayer` objects.

Finally, we add these players to our `ArrayList`:

```
...
        team.add(babe);
        team.add(gehrig);
        team.add(ruth);
        ...
```

Stare closely at all those crazy arrows in Figure [4.8](#fig-bpStackHeap3) and make sure you understand where they’re all going and why. Our `ArrayList` object, instead of showing `null` pointers, now has each of its slots pointing to a particular `Ballplayer` object. Elements 0 and 2 point to the *same* object, of course, because we added “`babe`” and later “`ruth`” and those two variables are pointing to the *same* object. (So we’re cheating here, baseball-wise: you can’t actually have the same player twice in the lineup! This is just an example.)

<figure id="fig-bpStackHeap3">
  <a id="fig-bpStackHeap3" name="fig-bpStackHeap3"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/bpStackHeap3.svg" alt="Memory after all the object creation done in buildDaTeam()." width="800" /></p>
  <figcaption><strong>Figure 4.8: </strong>Memory after all the object creation done in <code>buildDaTeam()</code>.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="i-shall-return" name="i-shall-return"></a>

#### “I shall return”

And now, we’re ready to polish off this bad boy.

```
...
        return team;
    }
```

That “`return`” statement packs a wallop. When the function is completed, two huge things happen. First, the function’s stack frame *is entirely wiped out.* Like, off the face of the planet. Every single variable in there is irrevocably deleted and never mentioned again.

When students first hear this, they’re sometimes dismayed – “what’s the point of calling a function then, if every single thing it creates is erased?” Ahhhh...but they’re only thinking of the *stack*, not the heap. The heap-ish things that a function accomplishes *do* live on, and as I said earlier, they are the reason the function existed in the first place. Almost all functions’ sole job is to inspect or manipulate the heap in some way.

When I say the stack frame is wiped out, here’s what’s wiped out: (1) all the named variables in the stack frame, (2) all the primitive type values in the stack frame (green boxes), (3) all the arrows emanating from the stack frame’s reference variables, (4) the word on the side of the diagram that names the function, and even (5) the horizontal line that separates it from the stack frame below.

The result is that the top stack frame gets vaporized, leaving `main()`’s stack frame open to the outside air. And that is exactly what we want, because it’s `main()`’s turn to take over now. Note that all the heap stuff is still there: objects on the heap have an unlimited lifespan, you’ll remember.

<figure id="fig-bpStackHeapFinal">
  <a id="fig-bpStackHeapFinal" name="fig-bpStackHeapFinal"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/bpStackHeapFinal.svg" alt="What memory looks like when we reach the end of main()." width="800" /></p>
  <figcaption><strong>Figure 4.9: </strong>What memory looks like when we reach the end of <code>main()</code>.</figcaption>
</figure>
<p>&nbsp;</p>

The other thing the `return` statement does, of course, is put the function’s return value in the proper place, just before it’s nuked. In this case, since our original line of code was:

```
ArrayList yankees = buildDaTeam();
```

it makes `yankees` refer to the object that was “returned,” namely the `ArrayList` that the shortly-to-die `team` variable is pointing to.

We run one more line of code just to show we can do something with the returned object (“`int rosterSize = yankees.size();`”) and the final result is as in Figure [4.9](#fig-bpStackHeapFinal). There’s no record of us having called a function at all – `buildDaTeam()` simply did its job dutifully and quietly, and `main()` gets to reap the result.

<a id="calling-a-function-from-a-function" name="calling-a-function-from-a-function"></a>

### 4.2.1 Calling a function from a function

By the way, this point is probably obvious by now, but let me clarify anyway: if you call a function, and that function *itself* calls *another* function, the same thing happens. The second function gets its own stack frame with its own variables, while both the first function and `main()` both get put on pause. There are at that moment *three* stack frames. When the second function returns, its stack frame disappears and the first function becomes active; and when the first function returns, *its* stack frame disappears and `main()` becomes active.

The terminology we use to describe this is somewhat obscure: when we create a new stack frame for a newly-called function we call it **pushing** a new frame on the stack. When we return, and get rid of it, we call it **popping** the frame off the stack. Push and pop are lingo you’ll see in Data Structures class, when a data structure called a “stack” is introduced. That stack data structure is a more general category of memory management technique, of which “the stack” of our present chapter is an example.

Anyway, this whole push-a-frame-every-time-you-call-a-method thing (and pop-the-top-frame-every-time-you-return thing) is central to how any computer program operates. It’s how your program breathes.

<a id="calling-methods" name="calling-methods"></a>

## 4.3 Calling methods

The mechanics of calling a function are just the same as when calling a method, except for one thing: `this`. It turns out that when you call a method on an object, you’re adding one more thing to the stack: a reference to the object the method was called on. And that, of course, is precisely what “`this`” means.

Let’s pan over to a different part of our fictitious baseball simulator: the `Ballplayer` class itself. Part of the code for it is in Figure [4.10](#fig-BallplayerCode).[^24]

<figure id="fig:BallplayerCode">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>class Ballplayer {
    String name, position;
    int uni, numHits, numAtBats;

    Ballplayer(String name) {
        this.name = name;
        this.numHits = 0;
        this.numAtBats = 0;
    }

    void strikeout() {
        this.numAtBats++;
    }

    void getAHit() {
        this.numHits++;
        this.numAtBats++;
    }

    double getBattingAverage() {
        return ((double) this.numHits)/this.numAtBats;
    }
    ...
}</code></pre>
<figcaption>Part of the <code>Ballplayer</code> class.</figcaption>
</figure>

We’re going to have a different class for pitchers, since they have different stats (see Figure [4.11](#fig-PitcherCode)).[^25] The only method we’ll show on the `Pitcher` class is `.face()`, which is where a pitcher “faces” (pitches to) a batter in our simulation. The result will either be strikeout or a hit in our extremely simplified view of the baseball world.

<figure id="fig:PitcherCode">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>class Pitcher {
    String name, handedness;   // L or R
    int uni, numKos;
    double koDominance;        // between 0 and 1
    static java.util.Random rng = new java.util.Random();

    ...
    void face(Ballplayer batter) {
        double koRandNum = rng.nextDouble();
        double batterRandNum = rng.nextDouble();
        if (koRandNum &lt; this.koDominance) {
            batter.strikeout();
            this.numKos++;
        } else {
            if (batterRandNum &lt; batter.getBattingAverage()) {
                batter.hit();
            } else {
                batter.strikeout();
                this.numKos++;
            }
        }
    }
}</code></pre>
<figcaption>Part of the <code>Pitcher</code> class.</figcaption>
</figure>

<a id="Random" name="Random"></a> One item of note is the `static` variable `rng`, which stands for **r**andom **n**umber **g**enerator. It’s an instance of the `java.util.Random` class, which the Java API provides to roll random numbers. Every time you call `.nextDouble()` on a `Random`, it generates a new random number between 0 and 1. It makes sense for this to be a `static` variable, since the random number generator itself is an object that all objects will share and use.

The specifics of the `.face()` algorithm aren’t important to understand. What is important is what happens in memory as this method is called. Let’s say our `main()` has the code in Figure [4.12](#fig-showdownCode). After executing all lines but the last one, we have the picture in Figure [4.13](#fig-pitcherStackHeap1). Take a moment and convince yourself it’s correct in all details.

<figure id="fig:showdownCode">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>public static void main(String args[]) {

        Ballplayer joltinJoe = new Ballplayer(&quot;Joe Dimaggio&quot;);
        joltinJoe.setUni(5);
        joltinJoe.setPosition(&quot;OF&quot;);

        Ballplayer theSayHeyKid = new Ballplayer(&quot;Willie Mays&quot;);
        theSayHeyKid.setUni(24);
        theSayHeyKid.setPosition(&quot;OF&quot;);

        Pitcher bestOfAllTime = new Pitcher(&quot;Sandy Koufax&quot;);
        bestOfAllTime.setUni(32);
        bestOfAllTime.setHandedness(&quot;L&quot;);
        bestOfAllTime.setKoDominance(.5);

        bestOfAllTime.face(theSayHeyKid);
    }</code></pre>
<figcaption>A mighty showdown on the diamond.</figcaption>
</figure>

<figure id="fig-pitcherStackHeap1">
  <a id="fig-pitcherStackHeap1" name="fig-pitcherStackHeap1"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/pitcherStackHeap1.svg" alt="The baseball simulator’s memory immediately before executing the last line of main() (“bestOfAllTime.face(theSayHeyKid)”)." width="800" /></p>
  <figcaption><strong>Figure 4.13: </strong>The baseball simulator’s memory immediately before executing the
<em>last</em> line of <code>main()</code>
(“<code>bestOfAllTime.face(theSayHeyKid)</code>”).</figcaption>
</figure>
<p>&nbsp;</p>

And now for the moment we’ve all been waiting for: the first pitch of a new (fantasy) baseball season, in which Sandy Koufax, the greatest pitcher of all time, will face down Willie Mays, quite possibly the greatest hitter of all time. I can’t stand the suspense!!

<figure id="fig-pitcherStackHeap2">
  <a id="fig-pitcherStackHeap2" name="fig-pitcherStackHeap2"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/pitcherStackHeap2.svg" alt="Memory while on the last line of .face()." width="800" /></p>
  <figcaption><strong>Figure 4.14: </strong>Memory while on the last line of <code>.face()</code>.</figcaption>
</figure>
<p>&nbsp;</p>

Figure [4.14](#fig-pitcherStackHeap2) shows how memory looks during this thrilling matchup. We’re inside the `Pitcher`’s `.face()` method, and so it has its own stack frame as expected. But I want to draw your attention to two crucial aspects of this diagram:

1.  First, notice we have a visitor. On the stack frame, in addition to the other expected variables, is none other than “`this`”. Realize that `this` is really just a reference variable like any other. What does it refer to? *The object the method was called on*, of course. In this case, it’s Sandy Koufax. How do we know? Because we didn’t just say “`face(theSayHeyKid)`” but “*`bestOfAllTime.`*`face(theSayHeyKid)`”. So the object that `bestOfAllTime` refers to will be pointed to by `this` while we’re inside the method. Ponder this deeply.

2.  Second, recognize that the `batter` argument – which is a reference variable of type `Ballplayer` – is referring to the *same* object that `theSayHeyKid` is pointing to back in `main()`. It is emphatically ***not*** a copy of the object. That’s critical, because otherwise our `.face()` method would have no way of updating Willie Mays’ stats as a result of this confrontation.[^26]

Drum roll, please, before we hear the announcer: *“...and it’s a scorching four-seam fastball from Koufax: swing and a miss, strike three!”* The way the random numbers turned out in this example, Koufax was so overpowering that he struck out Mays without the latter having a fighting chance. (See how `koRandNum` was less than Koufax’s `koDominance`, so he blew him away without the `else` statement coming into play – *i.e.*, without Mays’ batting prowess even having a chance to shine).

Don’t worry, Willie: maybe you’ll get one of your 660 lifetime home runs next time you’re up to bat. Console yourself with this: a different “Willie” Hall of Famer (Willie Stargell) once quipped, “trying to hit against Sandy Koufax is like trying to drink coffee with a fork.”

<figure id="fig-pitcherStackHeapFinal">
  <a id="fig-pitcherStackHeapFinal" name="fig-pitcherStackHeapFinal"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/pitcherStackHeapFinal.svg" alt="The final memory picture. Note the changed inst vars!" width="840" /></p>
  <figcaption><strong>Figure 4.15: </strong>The final memory picture. Note the changed inst vars!</figcaption>
</figure>
<p>&nbsp;</p>

The last diagram of the chapter, Figure [4.15](#fig-pitcherStackHeapFinal), shows the situation when we return to `main()`. It’s important not to miss the main point here: both objects (`Pitcher` and `Ballplayer`) have their stats updated as a result of this showdown. If you’re coming from a language like C++, which passes objects by value, you might be raising your eyebrows right about now. Get used to it. In Java, passing an object to a function/method makes *that exact object* available to the function/method, not a copy. And certainly `this` is a reference to the very object the method was called on, not a copy of it. This turns out to be almost always what we want.

<a id="ch-exceptions" name="ch-exceptions"></a>

[^24]: Apologies to non-baseball fans. All you really need to understand this example is that in baseball, every batter accumulates a number of “at bats” (chances to come to the plate and hit against a pitcher) and a number of “hits” (times he/she actually hit the ball and made it at least to first base). A player’s “batting average” is the hits over the at bats; it ostensibly tells you how likely (on a scale of 0 to 1) that player is to get a hit if he/she bats.

[^25]: Here, we’re going to model each pitcher as having a “`koDominance`” (“KO” is baseball lingo for “strikeout,” btw). This is a number between 0 and 1 indicating the probability of overwhelming the batter with a strikeout without that batter being able to do anything about it.

[^26]: If you learned these terms in 220, this point can be equivalently stated as follows: “Java uses **pass-by-reference** for objects, not **pass-by-value**.” (Java *does* use pass-by-value for *primitive types*, as we’ve seen: `int`s and such have their own presence on the stack, and so are *copied* from stack frame to stack frame.)

