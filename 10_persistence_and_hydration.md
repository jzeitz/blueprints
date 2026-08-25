# 10 Persistence and hydration

Often, we want some of our objects to maintain their existence between executions of the program. They’re intended to be durable and lasting, and so we need a way to record their details in some kind of permanent record so they can be resurrected later.

Examples abound. Consider a social media app, where new users can register, login, post messages, friend each other, *etc.* We’d likely store information about all this in various `User`, `Post`, `Profile`, and `FriendRequest` objects. But it sure would be a bummer if all that data disappeared any time the server needed to be restarted!

Or consider a drawing application, which we can use to create figures like lines, rectangles, circles, and so forth, to create the kinds of diagrams contained in this book. Our `Drawing`, `Line`, and `Rectangle` objects, whose instances held information about position, size, and color, would be next to useless if they weren’t able to store themselves permanently somehow, to be reloaded in a later execution of the app. It would be like a word processor without a “save” function.

What we want is a way to **persist** (or save) an object, and **hydrate** (or restore) it later. Persistence is taking an ephemeral, in-memory object and writing it out to some form of permanent storage – a file in the filesystem, a database, a network drive, or anything else that will stay put even when the program ends. Hydration is the reverse process: resurrecting that stored version of the entity’s state into a living, breathing object once again.

<a id="java-object-serialization" name="java-object-serialization"></a>

## 10.1 Java object serialization

There are several ways to implement such operations. One, which I don’t recommend, is built into Java and is called “serialization.” The `java.io` package has two classes – `ObjectOutputStream` and `ObjectInputStream` – for this purpose. The idea is that just as you can write primitive types like integers and strings to a stream with familiar file I/O operations, you can also read and write bona fide objects themselves.[^38] Just open an `ObjectOutputStream` to a file and call `.writeObject()`, and the object you pass, in its entirety, will be saved in the file. `ObjectInputStream.readObject()` performs the reverse process.

This all sounds like a great idea, but there’s some serious practical difficulties to consider. For one, `ObjectOutputStream` stores objects in a **binary format** rather than a **text format**. This means that the files it produces can’t be easily analyzed – they’re compact, but opaque, sequences of 1’s and 0’s. If you try to open such a file in a text editor like `vim` to inspect what objects and values it contains, you’ll get gobbledy-gook. The upshot is that it’s nearly impossible to debug your program or even figure out what was saved.

Just as problematic is the fact that serialization is not **forwards-compatible**. When you write an object to a stream in this way, the data that is persisted is hard-wired to the particular version of the class the object is a member of. This isn’t a problem if your code is completely, permanently stable. But during a development cycle, you’re constantly changing the nature of many classes, including their instance variables, names, and types. As soon as you change a class in any significant way, *bam!!* all previously stored copies of objects are now unreadable. When you try to hydrate them with `ObjectInputStream`, it’ll break saying, “whoa, the class of this stored object was an old version of the class – it doesn’t match the current `.java` file.” And that data is, for all intents and purposes, lost.

I’ve learned the hard way that when you persist objects, you want to store them in a format which is transparent and forwards-compatible. You need to be able to inspect exactly what was stored, and have that data be readable even if you change the class’s definition later on.

<a id="using-a-database" name="using-a-database"></a>

[^38]: All objects that are saved and restored in this way must be from classes that are declared to “implement” the `java.io.Serializable` “interface.” We’ll talk about implementing interfaces in Section [12.4](#sec-interfaces).

## 10.2 Using a database

An excellent solution for persistence and hydration is to use a Database Management System (DBMS) like MySQL, PostgreSQL, or MongoDB. These products specialize in this very task. Some, like those with “SQL” in the name, create **relational databases** which hold rectangular tables of data records, sort of like gigantic spreadsheets. Others are called **non-relational** or **NoSQL databases** and can store data in a more flexible, non-rectangular format. Programs in Java (or any other language) can create **connections** to either kind of database, and read/write to them with standard commands.

The reason I won’t go further into this option is because it’s really a separate topic from OOA&D, and merits a whole course in its own right (at UMW, it’s CPSC 350). Once you learn that material, it’s really the best way to do the whole persistence/hydration thing.

<a id="using-plain-text-files" name="using-plain-text-files"></a>

## 10.3 Using plain text files

In this book, I’ll just explain how to do caveman-style persistence and hydration: using plain text files. This will allow you to leverage your basic file I/O knowledge from previous programming courses to achieve our purpose of making objects persistent.

The first thing we need to decide is how to organize our storage. Should each object have its own file? Should all objects of the same class be stored in one file? Or should *everything* we want to persist be stored in one file?

There are arguments for all of these, and it really comes down to the needs of the application. If we have a file-based save/restore paradigm, like our drawing editor example from earlier, it probably makes sense to store everything in a single file. When the user chooses “save,” we write their entire drawing to the filename of their choice, and when they choose “open,” we read it back.

In a social network scenario, on the other hand, we probably want more granularity. As soon as a user posts a new message or changes their status, we want to create or re-write *one* file (not our entire memory footprint) with the updated information. This way we can write in little snippets as we go, creating a bunch of files in a directory that collectively represent the entire state of the application. When the system is taken down and rebooted later on, it reads all those files to reconstruct its previous state.

<a id="sec-resortExample" name="sec-resortExample"></a>

### 10.3.1 Example: a resort reservation system

Here, let’s assume that we want the first scenario: a single file that contains all relevant information to the application. We’ll create part of a simple hotel reservation system, which stores and retrieves information about various resort destinations. It consists of just two classes: `Resort`, objects of which represent individual hotels; and `ReservationSystem`, the main program.

For simplicity, I’m only going to show the parts of the program that are related to persistence and hydration. (Clearly there are lots of other things the code would need to do, like display lists of matching hotels in response to searches, and actually make reservations.)

The key idea is this. Each class whose objects we want to save needs two things:

<div class="compactitem">

For persistence, a `.persist()` method that writes the object out to the `PrintWriter`[^39] passed.

For hydration, a constructor that takes a `Scanner`[^40] and creates a new object based on the information queued up on that `Scanner`.

</div>

Let’s do the `Resort` class first. The key question is: what do we want the persisted form of a `Resort` object to look like? Any way of writing all the necessary information in a way that we can unambiguously get it back will do. I vote for this:

```
Westword Spa and Surf
312-555-1234
5 stars
$$$
This luxurious beach property
is a pleasure for all who visit.
Dogs and cats welcome too!
.
```

The textual representation of a `Resort` consists of the following parts:

<div class="compactenum">

A single line of text giving the resort’s name.

A single line of text giving the resort’s telephone number.

A single line of text with a digit from 1 to 5, followed by a space and the String “`stars`” (or “`star`”).

A single line of text with dollar signs, the number of which indicates the expense of the resort (on a scale of \$ to \$\$\$\$).

One or more lines of text giving a description of the resort.

A line containing only a period. <a id="item-delimiter" name="item-delimiter"></a>

</div>

As you’ll remember from your previous programming courses, that last item (#[\[item:delimiter\]](#item-delimiter)) is called a **delimiter** since it “delimits” (marks the end of) the resort entry.

Now, for the Java class. Figure [10.1](#fig-resort1) *almost* has what we want. Look at it carefully.

<figure id="fig:resort1">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>class Resort {
  private String name, desc, phone;
  private int rating, cost;

  Resort(Scanner s) {
      this.name = s.nextLine();
      this.phone = s.nextLine();
      this.rating = s.nextInt();
      s.nextLine();    // read and discard the &quot; stars&quot; part.
      this.cost = s.nextLine().length();
      this.desc = &quot;&quot;;
      String next = s.nextLine();
      while (!next.equals(&quot;.&quot;)) {
          this.desc += next + &quot;\n&quot;;
          next = s.nextLine();
      }
  }
  
  void persist(PrintWriter pw) {
      pw.println(this.name);
      pw.println(this.phone);
      pw.println(this.rating + &quot; &quot; +
            (this.rating == 1 ? &quot;star&quot; : &quot;stars&quot;));
      for (int i=0; i&lt;this.cost; i++) {
          pw.print(&quot;$&quot;);
      }
      pw.println();  // newline for the $$$
      pw.println(this.desc);
      pw.println(&quot;.&quot;);
  }
}</code></pre>
<figcaption>Our first cut at the <code>Resort</code> class.</figcaption>
</figure>

<a id="resort-hydration" name="resort-hydration"></a>

[^39]: `PrintWriter` is a class in `java.io` that has `.println()` methods for various data types. I like it for that reason. Otherwise, it’s essentially the same as any other kind of `Writer`, like a `FileWriter`.

[^40]: A `Scanner` is a class in `java.util` that can parse primitive types from a stream of text.

#### `Resort`: hydration

In Figure [10.1](#fig-resort1), the constructor is used for hydration. Perhaps the trickiest thing about it is that we *pass it a `Scanner` object*. Even if you’ve worked with `Scanner` before, this may be a new idea to you: passing one around between objects so that different objects can read different parts of a file. But that’s precisely what we’re doing here. Remember that with file I/O, you have a **cursor** open to a file, which is always “at” a particular location within the file. Reading from the `Scanner` (perhaps using one of the `.next*()` methods like `.nextInt()` or `.nextLine()`) **advances** the cursor through the file to the next bit.

So when a client calls “`new Resort(someScanner)`”, they’re saying “this `Scanner`’s cursor is currently positioned right at the beginning of some resort information. So please hydrate one `Resort` object for me by reading just that much of the file.”

The constructor proceeds to do just that. It reads the name, phone number, rating, cost, and description, in that order, ending when it reaches (and reads past) the period (“`.`”) delimiter. I’ll let you glance through the code and see if you agree with my implementation here. There are a few interesting nuances, like:

<div class="compactitem">

When reading the rating (“`4 stars`”) we call `.nextInt()` to read the number part, and then `.nextLine()` to read past and discard the rest of the line.

When reading the cost (“`$$$$`”) we take the length of the string (the number of dollar signs) and store that number.

When reading the possibly-multi-line description, we continually keep a lookout for the delimiter. As long as the lines we read are *not* the period on a line by itself, we append them to the end of our `desc` inst var, along with the newline character (“`\n`”) that `.nextLine()` discards.

</div>

All just fiddly stuff.

<a id="resort-persistence" name="resort-persistence"></a>

#### `Resort`: persistence

The inverse process of our constructor is our `.persist()` method, which works similarly: given a `PrintWriter` – to which other information has quite possibly already been written – write out the text representation of this `Resort` object.

Just a few things of note here:

<div class="compactitem">

If you haven’t seen the wacky syntax on the “`this.rating`” lines, it’s worth knowing. It’s called a “conditional expression” or a “question-mark-colon operator” and is a compact way of sticking a short `if`/`else` onto one line. It means “if the boolean expression before the question mark is true, replace this whole expression with the thing before the colon; otherwise, replace it with the thing after the colon.” Less than legible to beginners, but a nice shortcut for experts.

A simple `for` loop converts the integer `cost` into a string of dollar signs. We also have an explicit `.println()` after that loop so that we include the line feed after those dollar signs.

We explicitly write the delimiter (“`.`”) at the end of the description, so that when read back by the hydration process, the constructor knows where the description stops.

</div>

Clearly the persistence and hydration code for a class need to be kept in lock-step with each other. Adding a new field to the former, for instance, necessitates us reading that field in the latter.

<a id="detecting-the-end-of-a-sequence" name="detecting-the-end-of-a-sequence"></a>

#### Detecting the end of a sequence

I said above that Figure [10.1](#fig-resort1) is *almost* what we want. We’re going to make one change to it. When a client calls “`new Resort(aScanner)`”, it’s expecting the constructor to hydrate a `Resort` object and hand it over. But consider: what if there are no more `Resort` objects in the file?

Let’s zoom out a second and appreciate the context in which the `Resort` constructor will be called. We’ve made the design decision to store all our application’s information in a single file. This means that our save file is going to have lots of resorts in it, back-to-back-to-back, each separated from the following one by the period delimiter.

This in turn means that our code in `ReservationSystem` is going to be calling “`new Resort(aScanner)`” *in a loop* to hydrate all the objects. This will work great until the point at which we hit the end of the list. What then?

In that case, the `Resort` constructor can’t be allowed to finish, because *it doesn’t make sense for an object to be constructed at all*. So what should the constructor do in that case? Throw an `Exception`, of course, as we learned in Chapter [5](#ch-exceptions). This indicates to the client that the instantiation *failed* – there is no `Resort` object to be constructed, and the client should do what’s appropriate in that event (in this case, simply stop reading from the file).

The exception we throw can either be a “plain old `Exception`,” or a special type of exception that we create for this purpose. The latter approach requires the technique of *inheritance*, which we won’t cover until the next chapter. But I’ll give you a preview. By simply creating a one-line `NoMoreResortsException.java` file:

```
class NoMoreResortsException extends Exception {}
```

voilà, we can now throw `NoMoreResortsException`s in addition to plain old `Exception`s. This increases code readability (it’s obvious from the class name what this kind of exception indicates) and also allows us to distinguish this type of exception from other kinds of things that might go wrong (for instance, a bad filename or other problem accessing the filesystem).

The only other question is: how does the constructor know when it’s reached the end of the sequence of resorts? Depending on how we choose to structure the file, it might be when the end of the file is reached, or when some other delimiter is encountered. Let’s do the second case, and say that at the end of the resorts list, our file will contain a line with these five characters: “`-END-`”. When we hit this, we’ll know there are no more resorts to be hydrated.

Figure [10.2](#fig-modifiedResort) has the modified `Resort` constructor. It’s exactly the same except that after reading what it supposes is the resort’s name, the constructor sanity-checks that against the string “`--END-`”. If they’re equal, it realizes that it didn’t read a resort’s name after all, but instead *it hit the end of the list.* In response, it abandons the rest of the constructor, *refuses to instantiate an object*, and throws the exception back to the caller.

<figure id="fig:modifiedResort">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>Resort(Scanner s) throws NoMoreResortsException {
        this.name = s.nextLine();
        if (this.name.equals(&quot;-END-&quot;)) {
            throw new NoMoreResortsException();
        }
        this.phone = s.nextLine();
        this.rating = s.nextInt();
        s.nextLine();    // read and discard the &quot; stars&quot; part.
        this.cost = s.nextLine().length();
        this.desc = &quot;&quot;;
        String next = s.nextLine();
        while (!next.equals(&quot;.&quot;)) {
            this.desc += next + &quot;\n&quot;;
            next = s.nextLine();
        }
    }</code></pre>
<figcaption>The modified <code>Resort</code> constructor.</figcaption>
</figure>

<a id="reservationsystem-hydration" name="reservationsystem-hydration"></a>

#### `ReservationSystem`: hydration

And now, what does our overarching “read and write the whole file” code look like? Again, it depends on the structure of the file itself. Let’s say it’s formatted as in Figure [10.3](#fig-wholeFile). This file is comprised of the following parts:

<div class="compactenum">

A line with the resort chain name.

The year this data is applicable to, followed by some other text (“` season`”).

Another line of preamble (the hyphens), which we just have to read past.

A sequence of resort entries, each of which is delimited with a period.

The line “`-END-`” to indicate the end of the sequence.

A copyright notice, which we just have to read past.

</div>

<figure id="fig:wholeFile">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="lines"><code>Holiday Inn resorts
2019 season
-------------------------
Westword Spa and Surf
312-555-1234
5 stars
$$$
This luxurious beach property is a pleasure
for all who visit. Dogs and cats welcome too!
.
Roadkill Motel
306-555-4444
1 star
$$
The 1970&#39;s-style armchairs aren&#39;t the problem:
the holes in the walls and the odorific properties
are. Traveler beware!
.
ABC Inn
123-456-7890
3 stars
$$  
Nothin&#39; fancy, nothin&#39; broken. Your basic motel 
for the budget (but hygiene-conscious) traveler.
.   
-END- 
Copyright (C) 2019</code></pre>
<figcaption>The file format for our resort reservation system.</figcaption>
</figure>

Given this structure, our `ReservationSystem`’s constructor should work as in Figure [10.4](#fig-reservationSysClass) (p. ). Check out that `try`/`catch`/`while` loop construct very carefully. It’s short, but it’s also a doozy. Inside the body of the `try` block, we have what appears to be an *infinite* loop: after all, `while(true)` means “forever.” So we instantiate a `Resort` object and add it to our `ArrayList`, do it again, do it again, do it again...

<figure id="fig:reservationSysClass">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>public class ReservationSystem {
    private int year;
    private String chainName;
    private ArrayList&lt;Resort&gt; resorts;

    ReservationSystem(String filename) throws Exception {
        this.resorts = new ArrayList&lt;Resort&gt;();
        Scanner s = new Scanner(new FileReader(filename));
        this.chainName = s.nextLine();
        this.year = s.nextInt();
        s.nextLine();    // Read past &quot; season&quot;
        s.nextLine();    // Read past line of hyphens

        // Read all the resorts.
        try {
            while (true) {
                Resort r = new Resort(s);
                this.resorts.add(r);
            }
        } catch (NoResortException e) {
        }

        s.nextLine();    // Read past copyright
    }
}</code></pre>
<figcaption>The <code>ReservationSystem</code> class’s constructor.</figcaption>
</figure>

But it’s not really infinite and here’s why: eventually, the `Resort` constructor is going to discover that there aren’t any more resort entries in the file. When we ask it to hydrate the fourth `Resort` from Figure [10.3](#fig-wholeFile), the constructor won’t return: instead, it’ll throw a `NoMoreResortsException`. When that happens, we pop out of the `try` block and into the `catch` block, *which is outside the body of the loop*. So we’re officially done with the loop at that point, and carry on to read the copyright information at the end and we’re done.

And what does the `catch` block do? *Nothing.* That may seem pretty weird, but a moment’s thought will convince you otherwise. What should we do when we reach the end of the resorts? *Simply carry on.* Even though it’s an `Exception`, it’s not really an “error.” It just means, “oh, you wanted another `Resort` object, but actually there aren’t any. Carry on with your other business, Mr. Client.”

To be crystal clear, here’s what happens in the `try`/`while` construct when we read Figure [10.3](#fig-wholeFile):

<div class="compactenum">

It hydrates a `Resort` object, and adds it to the `resorts` `ArrayList`.

It hydrates a `Resort` object, and adds it to the `resorts` `ArrayList`.

It hydrates a `Resort` object, and adds it to the `resorts` `ArrayList`.

It tries to hydrate a `Resort` object...but catches the exception instead, pops out of the `try` block (and therefore also the `while` loop) entirely, and goes to the `catch` block.

The catch block does nothing.

It carries on reading the rest of the file.

</div>

Note carefully that *no exception is thrown from the constructor of the `ReservationSystem` class in this case!* Rather, the exceptions thrown by the *`Resort`* constructor are caught and dealt with by the `ReservationSystem` constructor. The only time the `ReservationSystem` constructor would throw an `Exception` is if something went wrong when trying to read the file (in which case an `Exception`, rather than a `NoMoreResortsException`, would be generated).

<a id="reservationsystem-persistence" name="reservationsystem-persistence"></a>

#### `ReservationSystem`: persistence

Finally, the `.persist()` method of the `ReservationSystem` class:

```
void persist(PrintWriter pw) {
        pw.println(this.chainName);
        pw.println("" + this.year + " season");
        pw.println("-----------------------------------");
        for (Resort r : this.resorts) {
            r.persist(pw);
        }
        pw.println("Copyright (C) " + year);
        pw.close();
    }
```

It’s quite simple. The main part is simply calling the `.persist()` method on each `Resort` object, so that they can persist themselves. The stuff before and after is just for the boilerplate.

<a id="ch-inheritance" name="ch-inheritance"></a>

