# 8 Java odds ’n’ ends

Before we continue our study of OOA&D proper, let’s look at a few Java-specific idiosyncrasies which will be all up in our business soon enough.

<a id="garbage-collection" name="garbage-collection"></a>

## 8.1 Garbage collection

No, I didn’t make that term up just to be funny. **Garbage collection** is actually the official name for a Java feature which was super innovative at the time, but which we now often take for granted.

Consider the code for a `Ball` class given in Figure [8.1](#fig-ballCode). When we run it, Java calls `main()`, which calls `play()`. At the end of `play()`, right before it returns, a memory diagram would look like Figure [8.2](#fig-ballMemory). Take a moment to see if you agree with all the details.

<figure id="fig:ballCode">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>class Ball {
    private String color;
    private int airPressure;

    Ball(String color) {
        this.color = color;
        this.airPressure = 0;
    }

    void bounce() {
        System.out.println(&quot;Boing!!&quot;);
    }

    static Ball play(int numBalls) {
        ArrayList equipment = new ArrayList();
        Ball b;
        int i;
        for (i=0; i&lt;numBalls; i++) {
            b = new Ball(&quot;red&quot;);
            b.bounce();
            equipment.add(b);
        }
        Ball basket = new Ball(&quot;orange&quot;);
        return basket;
    }

    public static void main(String args[]) {
        int x = 3;
        Ball myBall = play(2);
        System.out.println(&quot;My ball is &quot; + myBall.color + &quot;.&quot;);
    }
}</code></pre>
<figcaption>A class to illustrate the utility of garbage collection.</figcaption>
</figure>

At this moment, we have an active stack frame for the `play()` function which contains five variables of various types. And we’re getting ready to return the reference variable `basket` back to `main()`, which means that about a nanosecond from now `main()` will be assigning its new `myBall` variable to point to that orange ball.

<figure id="fig-ballMemory">
  <a id="fig-ballMemory" name="fig-ballMemory"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/ballMemory.svg" alt="A snapshot of memory, taken just before the play() function returns back to main()." width="800" /></p>
  <figcaption><strong>Figure 8.2: </strong>A snapshot of memory, taken just before the <code>play()</code> function
returns back to <code>main()</code>.</figcaption>
</figure>
<p>&nbsp;</p>

Okay, now let’s do it. We return to `main()`. As soon as we do, the memory diagram looks like Figure [8.3](#fig-ballMemory2). Take a close look. That second diagram is all correct, but something about it may strike you as a bit weird; namely, there are three objects on the heap *with nothing on the stack referencing them*. The `myBall` variable dutifully points to the orange ball that was returned, but the two red balls, and the `ArrayList` that contained them, are now disembodied from everything else. And in fact, they are effectively *lost* to the program. There’s simply no way to reference them.

<figure id="fig-ballMemory2">
  <a id="fig-ballMemory2" name="fig-ballMemory2"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/ballMemory2.svg" alt="The state of memory right after the return to main(). Notice there are now three unreachable objects on the heap." width="800" /></p>
  <figcaption><strong>Figure 8.3: </strong>The state of memory right <em>after</em> the return to
<code>main()</code>. Notice there are now three unreachable objects on
the heap.</figcaption>
</figure>
<p>&nbsp;</p>

If you’re unsure that there’s truly no way, ask yourself this question: “what line of code could we write to (say) change one of the `Ball` object’s color from red to blue?” The answer is: there is no possible line of code we could write to do that. To even get off the ground we’d have to start with a *name*, and there is no name we could possibly use to get at either of those red `Ball` objects.

Now with C++, a language that preceded Java by decades, this would be a bad situation called (I kid you not) a **memory leak**. The memory the program used to store those now-unreachable `Ball`s is now inaccessible to the program, and what’s worse, *C++ doesn’t realize that’s the case.* So those old objects just sit there, growing stale, occupying system memory that could be used to store other things instead. The program never realizes this, and so never reclaims that space. So the actual amount of memory the program has available to it has effectively shrunk.

In C++, the only remedy for this situation is for the programmer herself to keep track of which objects no longer have any stack references to them, and to explicitly `delete` those objects. This is a delicate task: fail to `delete` what is in fact delete-able and you’ll have a memory leak; eagerly `delete` what actually does have other references to it and your program will crash when that memory is reused by something else writing over the top of it. The whole situation is fraught with peril.

Enter Java, in 1995. Java featured **automatic garbage collection** which outsourced the whole responsibility for this from the programmer to a special Java background task called the **garbage collector**. Whenever the garbage collector runs, it intelligently sifts through the contents of memory, looking for junk that can’t be legally accessed anymore anyway. Whenever it finds such junk, it *automatically* tells the memory manager that that memory is no longer in use, and can therefore be repurposed the next time the program requests some memory with `new`.

Automatic garbage collection is lit. It means that pictures like Figure [8.3](#fig-ballMemory2) aren’t scary at all. Sure, we have three objects in the heap that can’t ever be reached, but the garbage collector will soon run, figure that out, and reacquire that memory so it can be used again. All this without the programmer having to think a thing about it. Memory leaks are in principle a thing of the past.

As with most good things, there are downsides too. One downside to Java’s approach is that the garbage collector thread decides to run “any time it darn well pleases.” As developers, we don’t ever tell Java to get off its butt and take out the trash (although there is a way to suggest this); rather, we just wait for it to run when it periodically thinks it needs to. This isn’t normally a problem, but it can be in mission-critial real-time applications with absolute performance deadlines. Think of the software running on a pacemaker, which is embedded in a human heart. The code *must* respond in a certain amount of time in order to trigger the heart to take its next beat! Now if, during our pacemaker program’s operation, the garbage collector suddenly decided to run in order to clean up lost memory, it might be a time-consuming operation in its own right. And our program could literally skip a beat (or beat later than it should) while waiting for it to finish. In situations like these, C++’s style of manual control does give us more fine-tuned flexibility over when exactly the reclamation of lost memory occurs. For most applications, though, we don’t need that flexibility and Java’s way of handling it is much appreciated.

<a id="sec-import" name="sec-import"></a>

## 8.2 The `import` statement

You’ve probably used `import` in almost every Java program you’ve ever written. Yet I’ve found most developers don’t really understand what it does. Java itself is partially to blame here: the word “import” was a poor choice for this, since nothing is “imported” at all.[^35]

Here’s a statement that surprises a lot of Java programmers: you can write *any* Java program – even one that uses stuff in the Java API – *without* an `import` statement. The left side of Figure [8.4](#fig-dontNeedImport) is such a program.

<figure id="fig:dontNeedImport">
<pre data-fontsize="\tiny" data-samepage="true" data-frame="single"><code>import java.util.ArrayList;

class YouDontNeedImport {                   class YouDontNeedImport {                                                 
  public static void main(String args[])      public static void main(String args[])
  {                                           {
    java.util.ArrayList celebs =                ArrayList celebs =
      new java.util.ArrayList();                  new ArrayList();
    celebs.add(&quot;Kim Kardashian&quot;);               celebs.add(&quot;Kim Kardashian&quot;);
    celebs.add(&quot;Justin Bieber&quot;);                celebs.add(&quot;Justin Bieber&quot;);
    celebs.add(&quot;Taylor Swift&quot;);                 celebs.add(&quot;Taylor Swift&quot;);
    p(celebs);                                  p(celebs);
  }                                           }
                                           
  static void p(java.util.ArrayList l) {      static void p(ArrayList l) {
    for (int i=0; i&lt;l.size(); i++) {            for (int i=0; i&lt;l.size(); i++) {
      System.out.println(&quot;People love &quot;           System.out.println(&quot;People love &quot;
        + l.get(i));                                + l.get(i));
    }                                           }
  }                                           }
}                                           }</code></pre>
<figcaption>The same Java program, using explicit inline package names (left), and the <code>import</code> statement (right).</figcaption>
</figure>

No `import` required. Instead, on the left-hand side of the figure, every time we want to refer to the `ArrayList` class, we specified it as `java.util.ArrayList`. That does require us to type out the full name three times, but it turns out to be all Java needs to understand perfectly which `ArrayList` class we want to use.

Now since programmers (myself included) are lazy, and want to avoid typing when possible, the Java gods invented the `import` statement. The *only* thing it does is tell Java “I don’t really feel like typing out `java.util.ArrayList` every time. That’s a pain. So Java, please know that when I type `ArrayList` in this file, I really mean `java.util.ArrayList`.”

The right-side of Figure [8.4](#fig-dontNeedImport) is exactly the same program, but now using the `import` statement to avoid a little typing.

Whether the savings are worth it in any particular case is up to you. My point here is just to demonstrate that the statement “`import java.util.ArrayList`” does *not* do anything remotely like “go and find the `ArrayList` code in the `java.util` package, and bring it in here so I can use it.” Nor is it true that “unless you import that class, you can’t use it.” Both are common Java myths.

<a id="dont-import" name="dont-import"></a>

[^35]: Also, the fact that it begins with a lower-case `i` just like C++’s “`#include`” statement reinforces this misconception – C++’s `#include` actually *does* include/import content.

#### Don’t `import *`

By the way, you may have seen the use of “`*`” syntax, like this:

```
import java.util.*;
import com.google.search.engines.*;
import edu.umw.stephen.coolclasses.*;
```

This isn’t a good idea. The reason is that it’s ambiguous. Suppose in my code I refer to a class called `Scanner`. Which `Scanner` do I mean? Should Java assume I wanted to avoid typing “” or “” or “”? It has no way of knowing. So if more than one of those packages defines a class with the same name (which is very possible), Java will at best not compile, and at worst give unexpected runtime behavior.

For this reason, using “`*`” in `import` statements is only acceptable when writing quick and dirty one-off code, not for anything that will stick around longer than your current coding session.

<a id="sec-generics" name="sec-generics"></a>

## 8.3 Java “generics”

Speaking of misleading terms, let me give you another one.

There are two ways to use a container class from `java.util` (like `ArrayList`, `Set`, or `PriorityQueue`). One way is to just create one without any syntactic fuss:

```
import java.util.ArrayList;
...
ArrayList stuff = new ArrayList();
```

and then put stuff in it:

```
stuff.add("Laundry");
stuff.add("Lunchbox");
stuff.add(new Car("Mazda", "MX-5"));
```

This is called a **heterogeneous** collection, because the things it contains are of different types (`String`s and `Car`s, this case).

Java allows this perfectly well, for reasons we’ll understand in detail later. Here’s the rub, though: when we get something *out* of the collection, we have to **cast** (or **typecast**, or **downcast**) it to the correct type before doing anything specific with it. This code, for example, does *not* compile:

```
// Doesn't work:
System.out.println("First item has " +
    stuff.get(0).length() + " letters.");
```

The reason is that we’re calling `.length()` on whatever object happens to be at position `0` of the list, and Java can’t know for sure whether that object will end up being a `String`, a `Car`, or something else. In particular, it can’t know that that object will even *have* a `.length()` method. So Java makes us do this:

```
// Works, due to explicit cast:
System.out.println("First item has " +
    ((String) stuff.get(0)).length() + " letters.");
```

This says, “Java, I give you my word. I promise the thing at position `0` *will* be a `String`, and I’ll stake my reputation on it. Please force it to be treated as a `String`, and if it turns out I’m lying, you have permission to embarrass me at runtime with a program crash.”

Having to do that is a rather high price to pay for the flexibility of being able to store any old thing in `stuff`. That’s why back in 2004, Java introduced the idea of **generics**, which allow you to restrict a collection to having only items of a single type. Here’s how you do it:

```
import java.util.ArrayList;
...
ArrayList<String> stuff = new ArrayList<String>();
stuff.add("Laundry");
stuff.add("Lunchbox");
stuff.add(new Car("Mazda", "MX-5"));    // Compile error
```

Our `stuff` is no longer a plain old `ArrayList`, but specifically an `ArrayList<String>` (pronounced “array list of strings.”) This tells Java, “please don’t let me put anything into this `ArrayList` *except* `String`s. I’m asking for this restriction because it’s for my own good.”

When we do this, trying to insert a `Car` (or anything else) will bomb at compile time, as it should. And now, we don’t have to typecast anything we get out of it: since Java knows it would only have put `String`s in, it knows that it will only get `String`s out. Therefore, “`stuff.get(0).length()`” works just fine, no cast necessary.

This is a good feature, and you should pretty much always use it. My only complaint is that I think the word “generic” is exactly the wrong word for it. They almost couldn’t have chosen a worse term. Saying you have “a generic `ArrayList`” sounds like it ought to mean the *first* style (above), where the type wasn’t specifically mentioned and therefore any object was fair game to put in it. But in actual fact, “a generic `ArrayList`” means “a specific, decidedly *non*-generic `ArrayList` that is declared to only hold values of a certain type.” Go figure.

<a id="wrapper-classes" name="wrapper-classes"></a>

## 8.4 “Wrapper” classes

This is a good time to explain the usage of Java’s **wrapper** classes. Recall that there are two kinds of Java variables: those that store primitive types (like `int`) and those that refer to objects (like `Car`). The biggest practical difference between these two, as we’ve seen, is where they’re stored: primitive types go on the stack (and hence are pass-by-value) whereas the objects pointed to by reference variables go on the heap (and hence are pass-by-reference).

Another difference relates to the container classes like `ArrayList` that we’ve just been discussing. All those `java.util` goodies, it turns out, can store any type of object...but it must be exactly that: an *object*. In particular, they can’t store primitive types.

So this means we can’t do this:

```
import java.util.ArrayList;
  ...
  ArrayList<int> uniformNumbers = new ArrayList<int>();   // NOPE
```

because there’s no such thing as “an `ArrayList` of `int`s.” That sucks because `int`s, `double`s, and `boolean`s are things we’d like to make `ArrayList`s of all the time.

Fortunately, there’s an easy way around this. Each primitive type has a “wrapper class” in Java: it is the mold for objects so simple that they don’t do anything except hold a piece of data: an `int` (or `char`, or `double`, *etc.*) We could do this, for instance:

```
Integer michaelJordan = new Integer(23);
    Integer derekJeter = new Integer(2);
    Boolean gameOfThronesRocks = new Boolean(true);
```

and produce the memory diagram in Figure [8.5](#fig-wrapper). Each object is nothing more than a shell that “wraps” a primitive piece of data.

<figure id="fig-wrapper">
  <a id="fig-wrapper" name="fig-wrapper"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/wrapper.svg" alt="Wrapper objects live on the heap." width="640" /></p>
  <figcaption><strong>Figure 8.5: </strong>Wrapper objects live on the heap.</figcaption>
</figure>
<p>&nbsp;</p>

So far this isn’t very exciting. But one reason we need it is so we can store primitive types in container objects like `ArrayLists`s. Here’s all we need to do to create our list of uniform numbers:

```
import java.util.ArrayList;
  ...
  ArrayList<Integer> uniformNumbers = new ArrayList<Integer>();
```

and it works, since the elements of the `ArrayList` are declared to be objects, as required. (Really teensy-tiny objects that don’t really do anything, but objects nonetheless.)

It’s nice that after this, Java lets us work with primitive variables rather than the wrapper classes:

```
uniformNumbers.add(23);
    uniformNumbers.add(2);
    uniformNumbers.add(20);
    int mikeSchmidt = uniformNumbers.get(20);
```

so we really only notice the wrapper part at instantiation time. This isn’t the only time we need to use wrappers, but it’s the only one we need in the immediate future.

<a id="sec-hashtable" name="sec-hashtable"></a>

## 8.5 The `Hashtable` data structure

One very, very common container type that we’ll use is . (If you’ve used a **dictionary** in Python, this is essentially the same thing.) A `Hashtable` holds a container of **key-value pairs**. Each key-value pair represents a *named* piece of data – the key is the name, and the value is the data. So unlike an `ArrayList`, where the data elements are numbered, and thus accessed by a numerical index, a `Hashtable` uses the keys to specify which piece of data is required.

An example will make this all clear. Suppose we want to keep track of superheroes and the names of their secret identities, so that if the government decides to legislate against super powers, we can hunt down all the potential perpetrators. We’ll do so in a `Hashtable` called `alterEgos`:

```
import java.util.Hashtable;
  ...
  Hashtable<String,String> alterEgos = new Hashtable<String,String>();
  alterEgos.put("Superman","Clark Kent");
  alterEgos.put("Batman","Bruce Wayne");
  alterEgos.put("Elastigirl","Helen Incredible");
```

This instantiation syntax may make you bug-eyed. You’ll see that we include not one but *two* types inside the “$`<...>`$” markers; in this case, both are `String`s. These two specify *the type of the keys, and the type of the values*. Since our keys are text (superhero names) and our values are also text (the names of the alter egos) it makes sense to make this a `String`-to-`String` hash table.

The `.put()` method is used to add a new key-value pair to the table. It is also used to *change* the value that goes with a particular key. That works because in a hash table, *every key goes with just one value*. If we ran a line of code like this:

```
alterEgos.put("Batman","Rich Dude");
```

then the `String` “`Bruce Wayne`” would be permanently removed from memory, and replaced by “`Rich Dude`”.

To retrieve the value that goes with a particular key, we use `.get()`:

```
String elastigirlTrueIdentity = alterEgos.get("Elastigirl");
  System.out.println("Pssst...Superman is really: " + 
      alterEgos.get("Superman"));
```

This looks much like the way we obtain items from an `ArrayList`, except that with `ArrayList.get()`, we passed an integer, and for\
`Hashtable.get()`, we pass a key (whatever type that may be).

A very common use of `Hashtable`s is to store objects based on some kind of name or identifier. For example:

```
import java.util.Hashtable;
...
Hashtable<Integer,Customer> customers = new Hashtable<Integer,Customer>();
...
customers.put(7533, new Customer("Joe Blow", "New Plymouth, ID"));
customers.put(6717, new Customer("Jill Hill", "New York, NY"));
...
Customer custNum6717 = customers.get(6717);
```

Here we’re storing `Customer` objects by their customer ID numbers, for easy retrieval by that later.

In this book, I’ll draw `Hashtable` objects as shown in Figure [8.6](#fig-hashtable). Its `contents` table is full of references: each box in the left column points to a key (in this case, an `Integer`) and the box to its immediate right points to the corresponding value (a `Customer`). Notice that there is no well-defined order to the entries in the table – in this case, even though `Joe Blow` was the first one inserted, he occupies the second row of the table. This is to emphasize that when you add a key-value pair to a `Hashtable`, it doesn’t remember anything about when you added it, only that you *did* add it.

<figure id="fig-hashtable">
  <a id="fig-hashtable" name="fig-hashtable"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/hashtable.svg" alt="A Hashtable of Customer objects, stored by their customer IDs." width="800" /></p>
  <figcaption><strong>Figure 8.6: </strong>A <code>Hashtable</code> of <code>Customer</code> objects, stored by
their customer IDs.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="iterating-through-hashtables" name="iterating-through-hashtables"></a>

### 8.5.1 Iterating through `Hashtable`s

One last thing about `Hashtable`s: you can iterate through them as you can iterate through any other collection (like an `ArrayList`). But it’s kind of tricky. Remember that there isn’t any inherent “order” to the key-value pairs, so you can’t say “give me the first one, then the second, then ..., all the way to the end.”

The way you achieve this is by using an **`Enumeration`** object, also from the `java.util` package. This is actually an example of the **Iterator** design pattern, which we’ll see in a later chapter. For now, mostly just memorize the approach.

You call `.keys()` on the `Hashtable` which returns an `Enumeration` of the “key halves” of the key/value pairs. Think of an `Enumeration` as just “a way to iterate through a group of things, one by one.” In this case, the “things” are the `Hashtable`’s keys. Every time you call `.nextElement()` on the `Enumeration` object, it gives you the next key and advances the “cursor” to point further on down the line. When you call `.hasMoreElements()` on the `Enumeration`, it tells you whether or not you can continue further. These two methods are just what you need to write a `while` loop to cycle through all the keys; and each time you get a key, you can use the original `Hashtable` to retrieve the corresponding value. To wit:

```
import java.util.Hashtable;
  import java.util.Enumeration;
  ...
  Hashtable<String,String> alterEgos = new Hashtable<String,String>();
  ...
  Enumeration<String> superheroNames = alterEgos.keys();
  while (superheroNames.hasMoreElements()) {
      String superheroName = superheroNames.nextElement();
      System.out.println(superheroName + " is really " +
          alterEgos.get(superheroName));
  }
```

So the *key* is retrieved directly from the `.nextElement()` method, but to get the *value* we have to go back to the `Hashtable` itself and call `.get()` with the key.

Also, remember that the order in which you’re given the key-value pairs here is *not* necessarily the order in which you inserted them. That order is irretrievable after the fact – if you need to keep track of it, you’ll need a separate data structure (perhaps an `ArrayList` of the keys, in order of insertion) to remember it.

<a id="command-line-arguments" name="command-line-arguments"></a>

## 8.6 Command-line arguments

Every Java program you’ve ever written has this line in it:

```
public static void main(String args[]) {
```

Have you ever wondered what that “`args`” thing is for?

Like all programming languages, Java lets you access the **command-line arguments** that the user typed after the program name when she ran the program. Command-line arguments are nothing new for a budding Linux user. For instance, this sort of command is second-nature to you by now:

`$ cp  Program1.java  /backup `

It consists of a command name (“`cp`”) plus two command-line arguments, which are: “`Program1.java`”, and “`/backup`.”

Now it turns out that *every* Linux program is capable of taking command-line arguments, including Java programs. Suppose I type this:

`$ java  Simulator  UMW  Marymount`

As you know, this is a command to run a Java program whose `main()` method is in `Simulator.java`. Apparently, the user is trying to simulate a basketball game between two opponents, and is using command-line arguments to specify which opponents.

The only question that remains is: how does the Java code get access to those strings that were typed on the command line when it was run? The answer is `args`. When `main()` is called, *Java passes the command-line arguments to it as an array of Strings.* It’s that simple. Inside `main()`, you can treat the variable “`args`” in the same way as any other array. For instance, if your code says:

```
class Simulator {
    public static void main(String args[]) {
        System.out.println("There were " + args.length +
            " command-line args.");
    }
}
```

then the output, when run with the command above, will be:

`There were 2 command-line args.`

And if your code says:

```
class Simulator {
    public static void main(String args[]) {
        System.out.println("First arg was: " + args[0] + ".");
        System.out.println("Second arg was: " + args[1] + ".");
    }
}
```

then the output, when run with the command above, will be:

```
First arg was: UMW.
    Second arg was: Marymount.
```

This is powerful because it allows users to run your program with different inputs and options *without* having to recompile it (or even have access to a compiler at all).

<a id="sameness-vs--identicality" name="sameness-vs--identicality"></a>

## 8.7 Sameness vs. identicality

Our last odd/end has to do with how Java determines whether two objects are “equal” to each other. It turns out that there are two different definitions of equality, which must be kept firmly separate in your mind: **sameness** and **identicality**.

Consider the memory diagram in Figure [8.8](#fig-sameness). Here we have four named variables: `p1`, `p2`, `p3`, and `p4`. Now riddle me this, Batman: at the moment this snapshot was taken, which of these variables do you consider to be *equal* to each other?

<figure id="fig-sameness">
  <a id="fig-sameness" name="fig-sameness"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/sameness.svg" alt="What does “equal” mean?" width="800" /></p>
  <figcaption><strong>Figure 8.8: </strong>What does “equal” mean?</figcaption>
</figure>
<p>&nbsp;</p>

I think we can agree that `p2` does not “equal” any of the others. That leaves the other three. Are `p1` and `p3` “equal?” Are `p3` and `p4` “equal?”

It all depends on what your definition of “equal” is, of course. And here’s how Java does it: it says that `p1` and `p3` are **the same**, while `p3` and `p4` are **identical**. “The same” means that the two reference variables refer to *the very same* object in memory. They are literally pointing to the same memory address, and so they are pointing to the same “copy” of the object. This is easy to see by imagining changes to that object – if the left-most Josh Gibson changed uniform numbers when he was traded from the Homestead Grays to the Pittsburgh Crawfords, both `p1` and `p3` would automatically see that change. They point to the same object, so they refer to the same uniform number variable: if it changes, they both change.

But `p3` and `p4` are not the same – they’re merely identical. They refer to two *different* objects which just happen to have the same internal state. Changing one would not affect the other. At the moment, they’re duplicate copies, but copies nevertheless.

(By the way, realize that sameness *implies* identicality. The objects `p1` and `p3` refer to the same, and therefore they are *also* identical.)

<a id="testing-for-sameness-and-identicality" name="testing-for-sameness-and-identicality"></a>

### 8.7.1 Testing for sameness and identicality

Sometimes a programmer cares about one of these conditions, and sometimes the other. Java has two syntaxes to distinguish between the two tests.

**To test for sameness, use “`==`”. To test for identicality, use “`.equals()`”.**

<figure id="fig:sameness">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>if (p1 == p3) {
        System.out.println(&quot;This WILL print.&quot;);
    }
    if (p3 == p4) {
        System.out.println(&quot;This will NOT print.&quot;);
    }
    if (p1.equals(p3)) {
        System.out.println(&quot;This WILL print.&quot;);
    }
    if (p3.equals(p4)) {
        System.out.println(&quot;This WILL probably print (but see below).&quot;);
    }</code></pre>
<figcaption>Testing for sameness vs. identicality.</figcaption>
</figure>

Figure [8.8](#fig-sameness) gives an example. In the first two lines of that code, we are testing for sameness. So even though the objects referred to by `p3` and `p4` are spittin’ images of each other, identical in every conceivable way, they are nevertheless *not* “`==`” to each other. But they might well be `.equals()` to each other...if we take the special step described next.

<a id="overriding--equals" name="overriding--equals"></a>

### 8.7.2 Overriding `.equals()`

It turns out that the last print statement of the preceding code statement will actually *not* get printed *unless we inform Java about what “identical” actually means for this class.* By default, Java will fall back to just using the sameness test when `.equals()` is used. The way to tell it how to test for identicality is to *override* the `.equals()` method for the `Ballplayer` class. Here’s how:

```
class Ballplayer {
    private String name;
    private int uni;
    private String pos;
    
    ...
    public boolean equals(Ballplayer b) {
        if (this.name.equals(b.name) &&
            this.uni == b.uni &&
            this.pos.equals(b.pos)) {
            return true;
        } else {
            return false;
        }
    }
    ...
}
```

We’ve told Java that for `Ballplayers`, “identical” means objects that have the same `name`, `uni`form number, and `pos`ition. We could have done anything else we wanted; for instance:

```
class Ballplayer {
    private String name;
    private int uni;
    private String pos;
    
    ...
    public boolean equals(Ballplayer b) {
        if (this.name.charAt(0) == b.name.charAt(0)) {
            return true;
        } else {
            return false;
        }
    }
    ...
}
```

Now any two `Ballplayer`s whose name started with the same letter would be considered “identical” – `Josh Gibson` would be considered identical to `Joe Dimaggio`. This is a weird idea, and not normally encouraged. But sometimes a situation does come up where it makes sense to say that one object `.equals()` another even if only *some* of their information matches.

<a id="beware-comparing-strings-use--equals" name="beware-comparing-strings-use--equals"></a>

### 8.7.3 *Beware* comparing `String`s! (Use `.equals()`)

Notice how in the very definition of `Ballplayer.equals()` we called the `.equals()` method for `String`s. You may have expected it to say:

```
public boolean equals(Ballplayer b) {
        // WRONG
        if (this.name == b.name &&
            this.uni == b.uni &&
            this.pos == b.pos) {
            return true;
        } else {
            return false;
        }
    }
```

instead. After all, that’s less typing, right?

But my choice here was deliberate, and when comparing `String`s in particular *you must always use `.equals()`* like this. The reason is esoteric, and has to do with how Java tries to conserve memory by re-using space for different `String` objects with identical contents. The upshot of this is that “`==`” *sometimes* works the way you expect, and other times does not. One minute you’ll find that `"Satchell" == "Satchell"` and then a moment later you’ll discover that `"Buck" != "Buck"`. It’ll seem random, and it basically is. But if you always use .`equals()` to compare `String`s, it’ll always return true when their contents are exactly the same, and you won’t have any painful late-night debugging sessions (for that reason, at least).

<a id="artifact" name="artifact"></a>

