# 11 Inheritance (1 of 2)

If one had to name object-oriented programming’s most “killer feature,” a good case could be made for **inheritance**. This specific technique for code reuse and modular flexibility underlies much of the “magic” that happens in well-architected OO programs, including most of the design patterns we’ll consider in later chapters. Developers need to know it, and know it well.

Interestingly, inheritance is used for two distinct (and essentially unrelated) reasons to achieve two very different kinds of results. I call these “**top-down inheritance**” and “**bottom-up inheritance**,” for reasons I’ll explain; the more standard terms are **interface inheritance** and **implementation inheritance**, respectively.

Curiously, when I was a young’un taking object-oriented programming in college, we learned *only* about the latter of these, and I was mystified early in my career when I saw the former in action and had no idea what the code was doing. Only then did I realize that although bottom-up inheritance is indeed useful, top-down inheritance is the real game changer. We’ll cover both in this chapter.

<a id="bottom-up-implementation-inheritance" name="bottom-up-implementation-inheritance"></a>

## 11.1 “Bottom-up” (implementation) inheritance

As you know, the Java API contains a class called `ArrayList`. The class diagram below shows an abbreviated version of it. Already there’s one possibly unfamiliar element to you here: the literal word “`Object`”. It might seem odd to learn that there is a *class* called *`Object`*, but that is indeed the case. And in fact this very class will come back later in the chapter and play a major role in Java’s version of inheritance. For now, just consider that we are working with the *non*-generic `ArrayList` type – *i.e.* the user will not declare “`ArrayList<String>`” but plain-ol’ “`ArrayList`” – so that the things that can be stored in it are “*any* type of `Object`.” That’s why we’re using the most general possible word here as the argument of `.add()`, `.remove()`, *etc.*

<div class="wrapfigure">

r5.5cm <img src="arrayList.svg" style="width:50.0%" alt="image" />

</div>

Now suppose we were writing a program that needed to manage a bunch of list-like data, and that `ArrayList` was just the ticket...except that it was missing one or more important features. For example, maybe in addition to inserting, removing, counting, *etc.*, we also needed the ability to *count the number of unique elements* in a list. The client code we’d like to be able to write is in Figure [11.1](#fig-dreamCountUnique).

<figure id="fig:dreamCountUnique">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>public static void main(String args[]) {
   ArrayList n = new ArrayList();
   n.add(&quot;Harry&quot;);
   n.add(&quot;Ron&quot;);
   n.add(&quot;Hermione&quot;);
   n.add(&quot;Harry&quot;);
   n.add(&quot;Harry&quot;);
   n.add(&quot;Dumbledore&quot;);
 
   System.out.println(n.get(3));         // prints &quot;Harry&quot;
   System.out.println(n.size());         // prints 6

   // *We want this to print 4, but no such method:
   System.out.println(n.countUnique());
}</code></pre>
<figcaption>Some client code we’d <em>like</em> to be able to write in our hypothetical program.</figcaption>
</figure>

This client code already works except for the last line, which of course contains a method we just made up. It’s sad that `ArrayList` meets all our needs except this one teensy one.

Several ways to get around this limitation come to mind. We could use a **has-a** association between `ArrayList` and a new class of our devising, “`CountUniqueArrayList`.” Each `CountUniqueArrayList` would have an `ArrayList` “under the hood” which it would use to actually store the data. Figure [11.2](#fig-countUnique1) gives the idea.

<figure id="fig-countUnique1">
  <a id="fig-countUnique1" name="fig-countUnique1"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/countUnique1.svg" alt="A first approach to enhancing a regular ArrayList....." width="720" /></p>
  <figcaption><strong>Figure 11.2: </strong>A first approach to enhancing a regular <code>ArrayList</code>.....</figcaption>
</figure>
<p>&nbsp;</p>

<figure id="fig-countUnique2">
  <a id="fig-countUnique2" name="fig-countUnique2"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/countUnique2.svg" alt=".....but this necessitates duplicating all the original methods." width="720" /></p>
  <figcaption><strong>Figure 11.3: </strong>.....but this necessitates duplicating all the original methods.</figcaption>
</figure>
<p>&nbsp;</p>

After writing the `.countUnique()` code, the last line of Figure [11.1](#fig-dreamCountUnique) would work like a charm. Trouble is...the other lines wouldn’t work anymore. $`\frownie`$  Obviously we have to be able to do “normal” `ArrayList` things with our class as well as calling our new special method. So we’d have to duplicate all the other `ArrayList` methods on our new class, and have them “pass through” the arguments to the underlying `ArrayList` that it holds. The result is the unwieldy, repetitive monstrosity in Figure [11.3](#fig-countUnique2), which is obviously not a good solution. Here’s what each of our “pass-through” methods would look like:

```
public class CountUniqueArrayList {
    private ArrayList al;

    public void add(Object o) {
        al.add(o);
    }
    public int size() {
        return al.size();
    }
    ...etc...
}
```

At the very least, this is clumsy, duplicative, and error-prone. But it could be even worse, if the `ArrayList` class evolves. Suppose the Java API expands to include a `.shuffle()` method on `ArrayList`, which randomly jumbles the contents of the list? Every `ArrayList` in every line of Java code in the world could instantly take advantage of that. But our stunted `CountUniqueArrayList` could not: it would have to be changed to add a `.shuffle()` pass-through method before it could do what any other `ArrayList` could automatically do.

<a id="page-inheritanceArrows" name="page-inheritanceArrows"></a>

<figure id="fig-inheritanceArrows">
  <a id="fig-inheritanceArrows" name="fig-inheritanceArrows"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/inheritanceArrows.svg" alt="Diagrammatic elements for inheritance. (Compare with Figure 6.2, p. .)" width="560" /></p>
  <figcaption><strong>Figure 11.4: </strong>Diagrammatic elements for inheritance. (Compare with Figure <a
href="#fig-assocArrows">6.2</a>, p. .)</figcaption>
</figure>
<p>&nbsp;</p>

The solution is to use inheritance. *Instead of “**has-a**,” an inheritance association means “**is-a**.”* (See Figure [11.4](#fig-inheritanceArrows).) Instead of each `CountUniqueArrayList` *having* an `ArrayList`, we’re declaring that a `CountUniqueArrayList` in fact ***is*** an `ArrayList`. This gives it all the rights and privileges of any `ArrayList` including all of its methods and instance variables. All the code in Figure [11.1](#fig-dreamCountUnique) *instantly just flat works*. The UML equivalent is shown in Figure [11.5](#fig-countUnique3). Note carefully that we use an open-triangle arrowhead to designate inheritance, and that there are no other navigability, multiplicity, or role indicators.

<figure id="fig-countUnique3">
  <a id="fig-countUnique3" name="fig-countUnique3"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/countUnique3.svg" alt="Bottom-up inheritance in action. (Note the open-triangle arrowhead.)" width="800" /></p>
  <figcaption><strong>Figure 11.5: </strong>Bottom-up inheritance in action. (Note the open-triangle arrowhead.)</figcaption>
</figure>
<p>&nbsp;</p>

This may seem like cheating. Surely if we want to call a method on an object, we’re entitled to see that method in the UML diagram for that object’s class? Clearly, `.add()`, `.get()`, and `.size()` do not appear in `CountUniqueArrayList`’s box. But the magic of inheritance makes it work anyway. The rule is that you can call a method on an object if that method is defined on the object’s class...or on any **superclass**. `ArrayList` is said to be the “superclass” of `CountUniqueArrayList`. And that brings us to a slew of equivalent terminology.

<div class="samepage">

All of these expressions mean exactly the same thing:

<div class="center">

A is-a B\
A inherits from B\
A specializes B\
A is a subclass of B\
A is a subtype of B\
A is a derived class of B\
B generalizes A\
B is the superclass of A\
B is the supertype of A\
B is the base class of A\

</div>

</div>

You know something’s an important concept when there are a zillion equivalent terms for it. And so it is with inheritance.

Sometimes we say “A is a class, and B is its superclass.” Other times we say “B is a class, and A is a subclass.” These aren’t contradictory statements – it’s like saying I’m both a son (of my mom and dad) and also a father (of my three kids). You can totally be a son and a father at the same time. And a class can be both a superclass and a subclass.

By the way, if you have sharp eyes, you’ll have noticed I said “or *any* superclass” a few paragraphs ago. That’s because if A inherits from B, B can in turn inherit from some other class, which can itself inherit, *etc.* All the classes and their related sub/superclasses form what’s known as an **inheritance hierarchy**.

<a id="under-the-hood" name="under-the-hood"></a>

### 11.1.1 Under the hood

You might wonder how this magic works behind the scenes. It’s actually pretty simple. When we instantiate a `CountUniqueArrayList`, we not only allocate memory for all the `CountUniqueArrayList`-specific parts (if any), but also for its superclass parts.

Let’s take a different example so that we know what the “parts” actually are.[^41] Figure [11.6](#fig-studentClass) shows two classes in an inheritance relationship: a `Student` **is-a** `Person`. While a `Person` in general has a `name` and and `age`, the special type of person called a “`Student`” also has an `eagleOneID` and a `gpa`.

<figure id="fig-studentClass">
  <a id="fig-studentClass" name="fig-studentClass"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/studentClass.svg" alt="A Student is a special kind of Person, but a genuine Person nonetheless." width="720" /></p>
  <figcaption><strong>Figure 11.6: </strong>A <code>Student</code> is a special kind of <code>Person</code>, but a
genuine <code>Person</code> nonetheless.</figcaption>
</figure>
<p>&nbsp;</p>

<div class="samepage">

Now when we instantiate each of these classes:

```
public static void main(String args[]) {
        Person tony = new Person();
        tony.setName("Tony Stark");
        tony.setAge(39);

        Student peter = new Student();
        peter.setName("Peter Parker");
        peter.setAge(17);
        peter.setGPA(3.85);
        peter.setEagleOneID("000518989");
    }
```

</div>

the objects of each type look like Figure [11.7](#fig-studentObject). See how the `Student` object has *both* the required `Student` and `Person` instance variables, since it is both a `Student` and a `Person`. To Java, the fact that the `Person` “stuff” is in a separate little chamber inside the `Student` box is just a detail.

<figure id="fig-studentObject">
  <a id="fig-studentObject" name="fig-studentObject"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/studentObject.svg" alt="A Student, and an ordinary Person, in the heap." width="720" /></p>
  <figcaption><strong>Figure 11.7: </strong>A <code>Student</code>, and an ordinary <code>Person</code>, in the
heap.</figcaption>
</figure>
<p>&nbsp;</p>

The reason I call this technique “bottom-up inheritance” is that in order to use the special features of your new class, *you need to know you have an instance of the subclass.* In the code above, we couldn’t call `.setGPA()` on an ordinary `Person`: it would have to be a `Student`. We couldn’t call `.countUnique()` on just any Joe `ArrayList` – only `CountUniqueArrayList`s have that special method. Hence, the code that uses the classes views the hierarchy “from the bottom-up”; *i.e.*, from the perspective of the subclass. In fact, if all we instantiate are `Student`s (not `Person`s), then our `main()` method doesn’t even need to know there *is* a superclass. To `main()`, it’s all about `Student`s, and the fact that you can do ordinary person-ish things to a `Student` – like set its `age`, or ask it to `.work()` or `.sleep()` – seem just like other aspects of `Student`s.

The conventional term for this, “implementation inheritance,” comes from the fact that the reason we’re inheriting is *to steal the implementation.* Someone has already gone to the trouble of writing an `ArrayList` class – or a `Person` class – and we don’t want to reinvent the wheel. So we make use of that implementation (the code in the methods) and just add whatever else we want to the mix.

<a id="top-down-interface-inheritance" name="top-down-interface-inheritance"></a>

[^41]: It may or may not surprise you that I honestly don’t know what instance variables the `java.util.ArrayList` class has, or what they’re named. This is a perfect example of the wonders of encapsulation: millions of people across the globe use `ArrayList`s every day, and do not know or care how they function internally!

## 11.2 “Top-down” (interface) inheritance

Now top-down inheritance is where the real action is.

Let’s go back to our `ArrayList` example, and this time I’m going to write a different subclass, called “`SortedArrayList`.” Figure [11.8](#fig-sortedAL) shows this arrangement. The open-triangle arrow and the word “is-a” are just the same. The one thing that might strike you as odd, though, is that the methods on the subclass are *also all on the superclass*. Hey, we already had an `.add()`, an `.insert()`, and a `.set()`: what good is our new class that just duplicates this? As it turns out, a *lot*.

<figure id="fig-sortedAL">
  <a id="fig-sortedAL" name="fig-sortedAL"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/sortedAL.svg" alt="Top-down inheritance in action." width="720" /></p>
  <figcaption><strong>Figure 11.8: </strong>Top-down inheritance in action.</figcaption>
</figure>
<p>&nbsp;</p>

To explain why, first let me articulate my motive for creating the `SortedArrayList` type in the first place. I might have a program that needs to store various bits of data in `ArrayList`s – a common enough task – but it needs some of those lists to *always remain in sorted order*. Exactly what “in order” means depends on the data type, but we could expect for `Integer`s it would be numerical order, for `String`s alphabetical order, *etc.*

It’s easy to imagine a program that would need this feature. Perhaps it needs to print the various lists in some kind of reliable sequence, or to perform fast lookup via a binary search. Anyway, the point is: if I create a `SortedArrayList`, I’m doing so because I want a guarantee that no matter what I do to that list, I can always get the stuff out quickly, and sorted.

Now if you think it through, you’ll realize this is a different kind of situation than we had with `CountUniqueArrayList`. Previously, we had a *new feature* we wanted to add to an existing class – an `ArrayList` could do many things, but not count its number of distinct elements, and so we tacked that feature on to the top of it. But now, we don’t want a new feature so much as *different behavior for the original features.* We don’t want to add any new methods, but have *the existing methods act differently.* And thus is the essence of top-down inheritance.

Before we see it in action, let’s think about the implementation. You’ll notice that in Figure [11.8](#fig-sortedAL) only *some* of the methods appear in the subclass. These are called **overridden** methods: we say that `SortedArrayList`’s `.add()` “overrides” the base class’s `.add()`. Now can you figure out why those particular three methods are the ones we chose to override?

If you’re sharp, you’ll realize that those three methods are the only ones which, if we called the ordinary `ArrayList` version, would threaten to jeopardize the sorted nature of the list:

- If we have a sorted list, and `.add()` an item to it, our new expanded list might be unsorted if `.add()` just tacks the new item on to the end. Hence, <u>**we must override `.add()`**</u> with a version that adds the new element *in the correct place*.

- If I have a sorted list, and `.remove()` an element from it, the shorter list will still be sorted. So the superclass’s `.remove()` doesn’t mess anything up, and we can stick with it. No need to add a version to `SortedArrayList` at all.

- Whether the list’s elements are sorted or not, `.size()` acts the same for Pete’s sake, so we hardly need to override that one.

- On the other hand, if we `.insert()` an element at a specific location, we’ll mostly likely disturb the ordered-ness, so <u>**we must override `.insert()`**</u> as well, so that it puts the new element only where it truly belongs.

- The `.get()` method is an easy call: retrieving element \#9 out of a list doesn’t have any different behavior if the elements are sorted or not, so we leave that one out.

- Lastly, though, <u>**we must override `.set()`**</u> since changing one element’s value could throw the ordered-ness out of kilter, requiring resorting.

If you followed all that, you’ll realize that the choice of which methods to override in the subclass wasn’t an arbitrary one. It was dictated directly by the behavior we wanted our subclass to guarantee and preserve. Methods whose default implementations (in the superclass) wouldn’t work for our new type (in this case, those that threatened to jeopardize the order) must be replaced with versions appropriate to the subclass.

The word “override” is a good one, and it conveys almost exactly what it means, although don’t make the mistake of thinking that the ordinary `ArrayList`’s `.add()` method is completely obliterated by what we’ve done. *Au contraire*, for plain-Jane `ArrayList`s all over the world, that original `.add()` code will still run. Only if the object in question is one of our special subtype – only if it’s a `SortedArrayList` in addition to being a plan `ArrayList` – will our new method be substituted. Put another way, we’re not “overriding the `.add()` method for *everybody*,” just for objects of our new special type.

<a id="test-your-intuition" name="test-your-intuition"></a>

### 11.2.1 Test your intuition

<div class="samepage">

Okay, now to drill the concept all the way home. I want to ask you a question. Before reading on, consider the code below and ask yourself “what will its output be?” (Commit to an answer before you continue.)

```
public static void main(String args[]) {
      SortedArrayList sal = new SortedArrayList();
      sal.add("Thor");
      sal.add("Bruce Banner");
      sal.add("Captain America");
  
      getMad(sal);
  
      for (int i=0; i<sal.size(); i++) {
          System.out.println("Hero #" + i + " is " + sal.get(i));
      }
  }

  private static void getMad(ArrayList al) {
      al.set(0,"Hulk");
  }
```

</div>

To figure this out, we first observe that the code is instantiating our *new* special kind of `ArrayList`: a `SortedArrayList`. Therefore, we know that when `sal.add()` is called, *it’s our new `.add()`* that will get executed. (Later in `main()`, we call `sal.size()`, and this will of course trigger the ordinary `.size()` since we didn’t override that method.)

Now the big question, and the point of this exercise, is to consider what happens *inside* the `getMad()` function. Note very carefully that `getMad()` takes an argument of type *`ArrayList`*, not `SortedArrayList`. So `getMad()`, you might say, is itself unaware that `SortedArrayList`s even exist, let alone that it’s about to be given one.

So I ask you: will `ArrayList`’s ordinary `.set()` method be called, or will it be `SortedArrayList`’s new, ensure-the-list-stays-sorted `.set()` that will take over?

The critical answer is: *the subclass’s method will be called, even though the function itself doesn’t know it’s dealing with a subclass.* `SortedArrayList.set()` will be called in this case, which will swap `Hulk` with `Captain America` to keep the list alphabetically sorted, giving this output:

```
Hero #0 is Captain America
    Hero #1 is Hulk
    Hero #2 is Thor
```

This surprises lots and lots of folks. It certainly surprised me when I learned it (considerably after graduating college). I originally reasoned as follows: “`getMad()` was written to take an ordinary `ArrayList`, and hence its code was designed with only `ArrayList`s in mind. Surely this means that our three-hero-list, when `getMad()` receives it, will be treated just as any normal `ArrayList` would be. All that special overriding method stuff only happens when we *know* we’re dealing with a `SortedArrayList` in particular.”

The exact opposite is true. And it turns out that’s how we want it to be. Consider this very example: what good is a `SortedArrayList` if it doesn’t stay sorted? That was the whole point of the subclass! Yet we’d be threatening to violate this very principle if we ever passed it into contexts which didn’t know it needed to be sorted, and hence unwittingly jumbled it up. We must guarantee that *every time* `.add()`, `.insert()`, or `.set()` is called on it, our new functionality is triggered, whether or not the user of the object even knew that.

<a id="masquerading-and-smuggling" name="masquerading-and-smuggling"></a>

### 11.2.2 “Masquerading” and “smuggling”

Now why do I call this “top-down inheritance?” The reason is that unlike with bottom-up inheritance, you can use objects of your new subclass *without knowing they’re of that subclass, or that there even is a subclass.* As a user of the classes – like `main()`, above – you’re looking at the inheritance hierarchy from the top down.

A couple of other descriptive words I like to use for this are “masquerading” and “smuggling.” Here, the `SortedArrayList` `sal` is masquerading as an `ArrayList` – pretending to be one for the sake of the `getMad()` function. (And of course it’s not actually “pretending” because a `SortedArrayList` truly **is-a** `ArrayList`.) From `main()`’s point of view, we smuggled a `SortedArrayList` into the `getMad()` function, in cognito. Little did `getMad()` know that it wasn’t even dealing with an ordinary object of the base class. It was fooled by the disguise.

<a id="why-this-matters" name="why-this-matters"></a>

### 11.2.3 Why this matters

The reason this idea is so powerful is that it allows programmers to decouple the *what* from the *how*.

A chunk of code that only knows about the superclass (in our example, `ArrayList`) can dictate *what* to do with it. “First I’ll `.add()` these three elements, then I’ll `.remove()` one, then get the `.size()`, *etc.*”

In response to these method calls, the object itself – perhaps of a specialized subclass – decides *how* to carry out each one. An ordinary `ArrayList` tacks the new element onto the end when it’s told to `.add()` one, whereas a `SortedArrayList` decides to stick it in the appropriate place to preserve the order. The original code chunk can be blissfully ignorant of how the details of `.add()`, `.insert()`, *etc.* work for any particular type of `ArrayList`.

If you’re a videogamer, think of it in Smash Bros. terms. Every character in the game looks different, has different attack stats, different animations for punching and falling, a different “up smash” and “side special,” and so forth. But the main game engine code that coordinates the interaction between characters on a stage doesn’t have to worry about all those details. It can simply say, “hey, P1 (character \#1), your player just input a dash-left. Display the appropriate animation please.” The object for P1, who may happen to be Zelda, then displays her determinedly zooming to the left with her hair flowing behind her.

The game then says, “hey, P4, you just got punched. First, tell me your weight class so I know how far the knockback should be.” If character \#4 is Peach, her object responds, “I’m in the medium weight class.” The game then says, “thanks. Now display your ‘hit stun’ animation from your current position up to coordinates 562, 431.” The Peach object then shows her character flying through the air with her umbrella in a tizzy.

For even moderately complex programs, this ability to compartmentalize these two jobs is crucial – otherwise you end up with a 500-line function that’s a mass of spaghetti code. Software engineers call this decoupling “**separation of concerns**,” and it is among the most important principles in all of software development.

<a id="cool-can-we-do-both" name="cool-can-we-do-both"></a>

## 11.3 “Cool! Can we do both?”

A common question at this point is whether top-down and bottom-up inheritance can be combined in a single class. The answer is yes! If you create a subclass `A` of another class `B`, you could have some methods of `A` override the existing methods of `B`, and you could also have some brand new methods in `A` that weren’t present in `B`.

Any code that deals with `B` objects will automatically work for `A` objects also, and your new method implementations will be called when it does. And you can write code that calls your brand new methods, as long as that code *knows it’s dealing with an `A`*.

It’s not super common to combine the techniques, but I’ve seen it done.

<a id="a-word-of-warning" name="a-word-of-warning"></a>

## 11.4 A word of warning

I’ll finish this chapter with an observation from my years coding. Inheritance tends to be both an *underused* feature and an *overused* feature.

What I mean is that programmers (even experienced ones, sadly) sometimes fail to recognize situations in which inheritance would be appropriate, and their code becomes less elegant and more brittle as a result. Even more worrying, I’ve seen more than one “inheritance-happy” programmer in my career use it where it’s *not* called for. And this turns out to be even worse.

Although there are shades of grey, the basic rule for knowing when inheritance is appropriate can actually be boiled down to a single principle:

<div class="center">

 **Remember that “is-a” means “is-a.”**  

</div>

The time *not* to use inheritance is when you see some code that you want to reuse, but you really *don’t* have a conceptual “subtype” in mind.

An actual example: suppose your team is building a database system for 5k and 10k race results. There’s a `Runner` class with inst vars like `name` and `gender` and `dateOfBirth`. Then you say, “all right: to record a performance in a particular race, we need all that information about the runner, *plus* the bib number, finish time, date and location of the race.”

You may be tempted (as a colleague of mine once was) to create a `Performance` class which *inherits* from `Runner`. After all, every `Performance` object would then possess all the necessary attributes – those of the racer, and those of the race. What’s not to like?

Well, there are two problems. One is conceptual: could one possibly claim that a `Performance` **is-a** `Runner`?! Obviously not. The very fact that you could call `.getGender()` on a `Performance` object, or pass a `Performance` to a `Race.register()` method defies logic.

The other problem is practical: as these two nonsensically-joined classes evolve, more pressure builds in the system that exposes the design flaw. When a data entry mistake is corrected, for example, changing a `Runner`’s name from `"Stanly"` to `"Stanley"`, only one of Stanley’s performances will have its `name` corrected; the other independent copies for his other performances remain out of date. Even worse, suppose the need arises for different (legitimate) subtypes of `Runner`: `AmateurRunner` and `CompetitiveRunner`, say. Now the `Performance` class is really in a bind: it only inherits from the more general type, and would have to proliferate itself awkwardly (“`AmateurPerformance`” and “`CompetitivePerformance`”) just to stay in sync.

The lesson here is that your object-oriented model should strive to faithfully reflect conceptual reality; it should not use design features in gimmicky ways to achieve short-term programming wins. Always ask yourself “does this choice of classes really make *sense*?” as your guiding question.

<a id="ch-inheritance2" name="ch-inheritance2"></a>

