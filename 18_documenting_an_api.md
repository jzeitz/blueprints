# 18 Documenting an API

“**API**” – which historically stands for “Application Programming Interface” – is one of the dumber acronyms you’ll encounter. And worse, it’s commonly used to mean two different things: (1) a set of classes (and their methods) which a programmer could make use of in their own code, and (2) the documentation describing those classes/methods.[^59]

In common lingo, people speak of “programming to an API,” which means “writing some code which conforms to those documented classes.” Every time you’ve used an `ArrayList` or a `Scanner`, in fact, you have been doing this. Instantiating such objects, calling methods on them, and (importantly) reading the documentation at <https://docs.oracle.com/javase/8/docs/api/> to find out how they operate is all part of leveraging the built-in Java API for your own purposes.

These days, when we talk about using an API, we often mean writing code that connects over the Internet to some publicly-available service or database of information. Nearly every major Internet player these days – Google, Youtube, Instagram, Flickr, eBay, Dropbox, Spotify, Amazon, `data.gov`, GeoDB cities, *etc.* – has a publicly-accessible API. This allows you to write code (in any language) to connect to it and query it for information, perform commands, make purchases, and so forth. Browse <a href="dev.twitter.com" class="uri">dev.twitter.com</a> to get an idea of the rich functionality available to anyone with the technical savvy to understand and exploit an API.

It’s an interconnected, collaborative world. Developers rarely write all the code themselves anymore on a little isolated island. Instead, they share code for others to use, and take advantage of what’s been shared with them. If you can figure out how to effectively do that, you’ve increased your programming potential a hundredfold.

<a id="the-importance-of-good-docs" name="the-importance-of-good-docs"></a>

[^59]: By the way, the term “API” isn’t used only for object-oriented software. One could write some old-school procedural code (with functions and data structures, rather than encapsulated classes and methods), describe it, and call that an API as well.

## 18.1 The importance of good docs

Now in order to make it possible for other developers to use the code you so painstakingly wrote, it must be **documented** in a way that is clear, complete, and unambiguous. To appreciate the importance of this, I want to lead you in a thought experiment.

First, pretend you’re back in the 1990’s, a glorious time to be young and alive. In particular, pretend that *GPS and cell phones are not yet commonly available.* (Believe it or not, this was true in the recent past.)

Let’s suppose it’s Friday night, and you’re going to a party at the apartment of your acquaintance Biff. Biff lives up in North Stafford, and you’ve never been to his place before. Luckily, your close friend Filbert is also going to the party, and he’s been to Biff’s on many occasions. You’re picking him up at 8pm.

Consider the following two scenarios.

Scenario A:  
You’ll pick up Filbert (and possibly one or two others), and drive together to Biff’s apartment.

Scenario B:  
Filbert calls you at the last minute and says that he’s getting a ride with somebody else. He gives you *written directions* to Biff’s, however, so that you can get to the party on your own.

My question: in which of the above two scenarios are you *more* likely to successfully arrive at the party without getting lost? Or are both cases equally likely?

The careless thinker might at first conclude that the two cases are equally likely. After all, they both depend on Filbert’s knowledge of how to get to Biff’s. In one case, Filbert’s verbalizing the directions as you drive, and in the other case, he’s laying them all out for you in advance. But theoretically, as long as Filbert knows how to get there, you’ll be successful in both scenarios.

Theoretically. But in the real world, as everyone knows, it usually doesn’t work like that. In scenario A, with Filbert in the passenger seat, you have the chance to interactively ask about every intersection and every turn. But in scenario B, *Filbert had to specify everything perfectly in advance.* He had to describe the route with no errors, since there would be no chance to make corrections en route. He had to anticipate every question you might have, since he wouldn’t be there to answer them. That’s a lot of pressure on Filbert to give good directions.

Consider the following very realistic possibilities:

- Filbert wrote “left” when he meant “right” in step 3 of the directions because he’s human.

- Filbert just plain forgot step 5 of the directions because he’s human.

- When he wrote, “turn left at the next opportunity,” he meant “at the next *intersection*,” and assumed that would be obvious to you. However, you (quite naturally) thought he meant “the very next possible left,” which was down a side road.

- A road is closed, or there’s a traffic jam, and you need to improvise in order to make it to the party on time.

- *Etc.*

You can think of a dozen more. In all these cases, having Filbert with you in the car allows you to clarify ambiguities, fill in omissions, ask questions as they arise, and change course in response to unexpected circumstances. With the written directions, you have none of those options. Put another way, Filbert isn’t even at your disposal in Scenario B: your only asset is Filbert’s brain dump, as he was conceiving it at 6:13pm.

And by the way: most people are pretty bad at giving directions.

<a id="collaborating-with-someone-youll-never-meet" name="collaborating-with-someone-youll-never-meet"></a>

### 18.1.1 Collaborating with someone you’ll never meet

In case the above analogy isn’t plain, Scenario A corresponds to a software development team where your teammates are just down the hall. They’re just an email or a Slack away. You can ask questions, report bugs, or even request alterations as the need arises. The pressure is off, as far as documentation is concerned. In fact, why even bother trying to document everything exhaustively in advance, if your teammates can ask focused questions in real time?

Scenario B corresponds to you using a public API. The instructions written by a developer you will never meet are *your one and only chance* to comprehend how to use the thing. Those instructions had better be darned good, because there is no chance to ask questions on the road. They’d better clearly and exhaustively contain *everything* you’re likely to want to know.

By the way: most people are pretty bad at writing clear and complete documentation. The good news is that it’s possible to improve this through discipline, practice, and painstaking effort.

<a id="javadoc-mechanics" name="javadoc-mechanics"></a>

## 18.2 JavaDoc: mechanics

One of Java’s supplementary (but in retrospect, killer) features was the `javadoc` utility shipped with the JDK. The idea behind JavaDoc was to combine two previously incompatible aspects of code documentation. The key question is: where should the documentation be kept?

On the one hand, it seems that the English text describing how to use a software component (like a class, method, or package) ought to be maintained right alongside the code itself, in the source file. This promotes keeping the code and the docs in sync.

On the other hand, there are clearly many advantages to presenting the documentation in a rich, interactive, point-and-click hypertext format. Then the user can browse it non-linearly, read it with pretty formatting, avoid having to step around the code itself to read the next bit of documentation, *etc.*

So we seem to have two conflicting desires: to keep the documentation close to (and embedded in) the code, and to author it in a more flexible (and ideally, web-browser-accessible) way outside the code.

JavaDoc’s innovation was to say: “go ahead and store the documentation in the `.java` files themselves, to promote consistency. But we’ll create a separate tool that can examine the `.java` files and extract the documentation portions. The tool will then assemble those into a mini-website that other programmers can conveniently browse.”

To accomplish this, we use a special syntax to denote “JavaDoc comments.” Recall that one style of comment in Java is the multi-liner:

```
/*
   * This is a regular Java comment, and will be ignored by javac.
   */
```

JavaDoc comments are the same, except that they have a *double* asterisk at the beginning:

```
/**
   * This is a special JavaDoc comment, which will be ignored by
   * javac, but will be extracted by javadoc.
   */
```

You can place JavaDoc comments in three places:

- Immediately before a class definition, to provide a description of that class, and hints as to its usage.

- Immediately before a method definition, to describe what the method does, how to call it, and what will happen in exceptional conditions.

- In a special file called “`package.html`”, which will be placed in the source directory for a package, if you’re using Java packages.

The `javadoc` utility will automatically identify and extract the English text stored in JavaDoc comments in any of these three places, and assemble them into HTML files in the appropriate way.

<a id="markup-and-tags" name="markup-and-tags"></a>

### 18.2.1 Markup and tags

There are also a couple of cosmetic options you can take advantage of in JavaDoc comments. First of all, any valid HTML tag can be used directly in the comment, and will be formatted appropriately in the final mini-website. If you’re familiar with HTML tags like “$`<`$`b`$`>`$” (for boldface), “$`<`$`tt`$`>`$” (for a monospace, typewriter font) or “$`<`$`ul`$`>`$” and “$`<`$`li`$`>`$” (for bulleted lists), you can use them to style your text.

Second, there are special tags called “JavaDoc tags” that can be used to set apart certain meta-information and put them in a special place in the final HTML product. The most important ones are shown in Figure [18.1](#fig-taglist), though there are others. Each development team acquires their own culture, policies, and procedures that call for different pieces of information to be highlighted.

<figure id="fig:taglist">
<table>
<thead>
<tr>
<th style="text-align: center;">Tag/syntax</th>
<th style="text-align: center;">Location</th>
<th style="text-align: left;">Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: center;"><code>@author</code>  Jezebel</td>
<td style="text-align: center;">class</td>
<td style="text-align: left;">The primary or original author of the class. Using the first name, username, or initials of the author are common choices.</td>
</tr>
<tr>
<td style="text-align: center;"><code>@param</code>  <code>name</code>  description</td>
<td style="text-align: center;">method</td>
<td style="text-align: left;">What one of the arguments to the method means. “<code>name</code>” is either the name or the type of argument. “description” should begin with a lower-case letter and end with a period.</td>
</tr>
<tr>
<td style="text-align: center;"><code>@return</code>  description</td>
<td style="text-align: center;">method</td>
<td style="text-align: left;">How the return value of the method should be interpreted. “description” should begin with a lower-case letter and end with a period.</td>
</tr>
<tr>
<td style="text-align: center;"><code>@throws</code>  type  description</td>
<td style="text-align: center;">method</td>
<td style="text-align: left;">What type of exception might be thrown from the method and how it should be interpreted. “description” should begin with the word “if” and end with a period.</td>
</tr>
<tr>
<td style="text-align: center;"><code>{@link className}</code></td>
<td style="text-align: center;">anywhere</td>
<td style="text-align: left;">Create a clickable hyperlink to the class named.</td>
</tr>
<tr>
<td style="text-align: center;"><code>{@link className#method}</code></td>
<td style="text-align: center;">anywhere</td>
<td style="text-align: left;">Create a clickable hyperlink to the method named.</td>
</tr>
<tr>
<td style="text-align: center;"><code>@deprecated</code>  explanation</td>
<td style="text-align: center;"></td>
<td style="text-align: left;"></td>
</tr>
<tr>
<td style="text-align: center;">method</td>
<td style="text-align: center;">Mark this class or method as old and not to be used by new code. (Still supported temporarily for older code, but intended to be phased out.)</td>
<td style="text-align: left;"></td>
</tr>
</tbody>
</table>
<figcaption>Some commonly-used JavaDoc tags, and their meanings.</figcaption>
</figure>

A representative example showing many of these tags is in Figure [18.2](#fig-javadocTags), the HTML for which appears in Figure [18.3](#fig-javadocApi).

<figure id="fig:javadocTags">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>/**
 * A &lt;tt&gt;Ballplayer&lt;/tt&gt; represents a historical baseball player and
 * the composite statistics over his career. Each &lt;tt&gt;Ballplayer&lt;/tt&gt;
 * object is associated with one {@link Team} even if he played for
 * multiple teams in his actual career.
 * @author SD
 */
public class Ballplayer {
    ...
    /**
     * Constructs a new &lt;tt&gt;Ballplayer&lt;/tt&gt; object with &quot;empty&quot; stats
     *   (&lt;i&gt;i.e.&lt;/i&gt;, all set to their initial, default values.)
     * @param name the real (no nicknames) first and last name of the
     *   player.
     * @param uni the most well-known uniform number he played under.
     * @param team the mascot name (not city) of the {@link Team} he
     *   is most commonly associated with.
     * @throws NoTeamException if the &lt;tt&gt;team&lt;/tt&gt; parameter does not
     *   correspond to the mascot name of any known {@link Team}.
     */
    public Ballplayer(String name, int uni, String team)
        throws NoTeamException {
        ...
    }
    
    /**
     * Returns the player&#39;s career batting average, measured as total
     *   hits divided by total &quot;at bats.&quot; If the number of &quot;at bats&quot;
     *   is zero, returns 0.0 rather than give a divide-by-zero error.
     * @deprecated This method should be eschewed in favor of more
     *   recent stats such as {@link Ballplayer#getOnBasePercentage}
     *   and {@link Ballplayer#getSluggingPercentage}.
     * @return the batting average on a 0.0-to-1.0 scale.
     */
    public double getBattingAvg() {
        ...
    }
}</code></pre>
<figcaption>HTML and JavaDoc tags in action.</figcaption>
</figure>

<a id="generating-the-mini-website" name="generating-the-mini-website"></a>

### 18.2.2 Generating the mini-website

To actually generate the HTML in Figure [18.3](#fig-javadocApi), you’ll need to run the `javadoc` command with some options. The specifics here may vary depending on what kind of machine you’re running on and what access you have. Generally, assuming you’re on an Internet-accessible server and have administrator privileges, this is how you run it:

```
$ sudo javadoc -d /var/www/html -author *.java
```

The word “`sudo`” at the start of this sentence means “please allow me to execute the following command as the **root** user of the system”; *i.e.*, the super user who has all privileges. The reason this is necessary is that the directory `/var/www/html`, which this command says to write content in, is by default not writeable by ordinary mortals. You have to temporarily become Superman in order to write to it, which will require typing your password to confirm you’re really Clark Kent.

The “`-d /var/www/html`” bit is a command option with a parameter. The `-d` stands for “directory” and it says that the HTML that `javadoc` generates should be written to this directory. It’s a system-specific thing; on Ubuntu Linux (which I install on Google Cloud) this is the directory that Apache Web Server will look in to serve up content to browsers that connect to it. (More on that in a moment.) In other contexts, like if you have a user directory on a shared machine that you don’t have control over, you can often substitute something like “`-d /home/yourusername/public_html`” which will write the content to your account’s own directory for hosting HTML content to the world.

The “`-author`” part of the command says “yes, please *do* extract `@author` information and include it in the HTML. (The default is to not do that, which I’ve never understood.) Semi-related: by default `javadoc` only includes the **public** classes and methods in the HTML it generates, since JavaDoc is normally used to document public APIs. Sometimes there are reasons to produce JavaDoc content for *everything* in the class files – private, public, or anything else – and to do this you merely need to include a “`-private`” option here as well.

Finally, the “`*.java`” means to generate HTML for all the Java source files in the current directory. If you’re using packages, you can instead replace “`*.java`” with a sequence of fully-specified package names that can be located via the `CLASSPATH` variable. Note that you do have to tell `javadoc` to generate the *entire* mini-website at once; if you make just a change or two to one `.java` file, you can’t just regenerate the HTML for that one because then the entire mini-website will consist of nothing *but* that one class.

<a id="starting-the-web-server-and-connecting" name="starting-the-web-server-and-connecting"></a>

#### Starting the Web server and connecting

After all the JavaDoc’s mini-website content has been generated, you can access it via your browser. You can find out whether Apache Web Server is running by typing:

```
$ sudo systemctl status apache2
```

at the command line. If it gives a message like “whoa, apache2 not installed,” then you’ll need to install it via:

```
$ sudo apt install apache2
```

If it says it’s not currently running, then you’ll need to start it via:

```
$ sudo systemctl start apache2
```

Lastly, when this seems to be working, figure out what the external IP address is of your machine (it’ll be four numbers, each in the range 0-255, set apart by periods; for example, 35.237.255.14). Then, you can point your browser to <http://thatIPAddress> and you should be able to see your prettily-formatted HTML website like in Figure [18.3](#fig-javadocApi).

<a id="firewall-settings" name="firewall-settings"></a>

#### Firewall settings

Btw, if you can’t reach your JavaDoc site via the URL as described above, your problem might be that your system firewall is blocking the traffic. For Google Cloud, here’s how to fix that problem (at the time of this writing):

<div class="compactenum">

Go to `https://console.cloud.google.com/networking/`\
`firewalls/list`.

Click “Create firewall rule.”

Give it a name like “`allowhttp`”.

Choose “All instances in the network” from the “Targets” drop-down.

Make sure direction is “Ingress” and action is “Allow”.

For “Source IP ranges” put “`0.0.0.0/0`”.

Click TCP under “Specified protocols and ports”, and put in `80`.

Click “Create” to create the rule.

</div>

<figure id="fig-javadocApi">
  <a id="fig-javadocApi" name="fig-javadocApi"></a>
  <table><tbody>
    <tr>
      <td><img src="https://github.com/jzeitz/blueprints/raw/main/javadoc1.png" alt="" width="800" /></td>
      <td><img src="https://github.com/jzeitz/blueprints/raw/main/javadoc2.png" alt="" width="800" /></td>
    </tr>
  </tbody></table>
  <figcaption><strong>Figure 18.3: </strong>The generated HTML for the code in Figure <a
href="#fig-javadocTags">18.2</a>.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="javadoc-content" name="javadoc-content"></a>

## 18.3 JavaDoc: content

Okay, so that’s all the minutiae of how to get the JavaDoc syntax right and generate the website. You have to know this, but it actually isn’t the important part. The truly important question in all this is less-easily defined: how to actually write quality documentation that will communicate effectively to programmers I may never meet?

The answer is at once super simple and extremely nuanced. Here is the one and only rule that should guide your API documentation process:

<div class="shaded">

> **<span class="sans-serif">“Put yourself in the shoes of a Java developer who has never seen your code before. Write whatever that person would need to know in order to use your code properly.”</span>**

</div>

You might be surprised how much students (and professionals) struggle implementing this advice. It turns out that the human brain has a very difficult time envisioning what it’s like to *not already know* something. “Putting yourself in someone else’s shoes” just doesn’t come naturally, it seems. Nevertheless, you *must* do it, otherwise your documentation will be pretty useless.[^60]

<a id="class-documentation" name="class-documentation"></a>

[^60]: As an aside, this same mantra – “put yourself in the shoes of someone who doesn’t already know” – is the essence of another common activity: *teaching*. With few exceptions, I’ve discovered that a good teacher is one who can mentally put themselves in the shoes of their students, and remember what it was like to not already know the material. Conversely, bad teachers are inevitably poor at this exact skill, which is why it can sometimes seem as if they’re assuming you already possess the knowledge before they began to teach it!

### 18.3.1 Class documentation

Classes are the easier of the two main components (the other being methods) to write JavaDoc for. That’s because the purpose of class JavaDoc is mostly to orient the reader to the class’s purpose and what it collaborates with. Still, it’s certainly possible to leave important information undefined or ambiguous.

Let’s take a look a bad attempt to document the `Team` class from the baseball simulator example, followed by some better ones.

First (bad) attempt:

```
/**
 * A <tt>Team</tt> represents a group of {@link Ballplayer}s
 * who play baseball together.
 */
public class Team {
    ...
}
```

This JavaDoc succinctly sums up what the `Team` class is for, but I claim it leaves out at least two important pieces of *non-obvious* information. “Non-obvious” is the key word here: the stuff that would be obvious to a reader isn’t particularly important to document. It’s the things that *aren’t* clear that deserve attention.

One thing this JavaDoc is missing is the motivating *reason* for using the class. A fellow developer might read this and say, “okay, a `Team` is a group of `Ballplayer`s, but if that’s all it is, I’ll just use `ArrayList` instead, since I’m more familiar with it.” It’s a fair point: our JavaDoc hasn’t made the sale as to why it’s worth using.

Okay, so why *is* it worth using? At least two reasons are (1) it can be used as input to the `Simulator` class, in order to simulate a virtual ballgame, and (2) it has useful methods on it that provide summary statistics for the entire team. So let’s say that:

Second (better) attempt:

```
/**
 * A <tt>Team</tt> represents a group of {@link Ballplayer}s who play
 * baseball together, and can compute summary statistics about the
 * group's past performance. Two <tt>Team</tt> objects are required to
 * run a single-game simulation (see {@link Simulator#simSingleGame}.)
 * Methods like {@link Team#getTeamBattingAverage()} and
 * {@link Team#getWonLossRecord()} can be called to get aggregate
 * information about the team's performance.
 */
public class Team {
    ...
}
```

Better. And now for the second thing I found missing. One crucial aspect of documentation to include – and one that is easily overlooked – is the *assumptions* the developer was making when she wrote the class, but which a user of the class might not make. In this case, a glaring question is: “can a `Ballplayer` be a member of more than one `Team`?” Frank Robinson, for instance, was a Hall of Fame outfielder for both the Cincinnati Reds and the Baltimore Orioles. What would happen if I attempted to add him to two different `Team` objects? Is it perfectly okay? Is it forbidden, but not checked by the code? Or will adding him to the second object trigger a run-time exception?

It’s imperative that we know, because all three of the above behaviors are reasonable. In order to use this `Team` class, we need to know which one is the true behavior.

So let’s add that information in, together with an author tag, and call it done (at least for now):

Final attempt:

```
/**
 * <p>A <tt>Team</tt> represents a group of {@link Ballplayer}s who
 * play baseball together, and can compute summary statistics about
 * the group's past performance. Two <tt>Team</tt> objects are required
 * to run a one-game simulation (see {@link Simulator#simSingleGame}.)
 * Methods like {@link Team#getTeamBattingAverage()} and
 * {@link Team#getWonLossRecord()} can be called to get aggregate
 * information about the team's performance.</p>
 * 
 * Note that a <tt>Ballplayer</tt> can be a member of <i>any number</i>
 * of teams. (This will happen if a player was traded during his
 * career, for instance.) In this case, the summary statistics for each
 * <tt>Team</tt>, and its performance in a simulation, will take place
 * as though that player's entire career stats applied to <i>each</i>
 * of his teams.
 *
 * @author Stephen
 */
public class Team {
    ...
}
```

Apparently, `Stephen` has decided to write the `Team` code to deliberately *allow* a ballplayer to be a member of more than one team. This JavaDoc also spells out a possibly unexpected caveat of this decision: the system doesn’t separately keep track of which stats a player accumulated on which of his teams, but simply lumps them all together in a single `Ballplayer`. This has an important impact on what to expect from the simulator’s behavior, if (for instance) a player was traded late in his career. If you have an aging Ricky Henderson on your L.A. Dodgers squad, that team is going to benefit from *all* Ricky’s legendary base-stealing, even though almost all of it occurred with different teams earlier in his career.

The point is that this clarifies an important case that perhaps wasn’t obvious at first. In general, it’s really easy to think of only the “sunny day” scenarios, and to write the documentation describing what is normally pretty obvious anyway. It’s harder to step out of the box and recognize what cases *aren’t* so obvious – in this example, the multiple-team-players question – and give the user of the class guidance on what to expect.

<a id="method-documentation" name="method-documentation"></a>

### 18.3.2 Method documentation

Method documentation is a higher-stakes affair than class documentation, simply because there are more details to remember and to get right. It’s not often that a fellow developer gets off in the weeds about what a class is even used for; but it’s not rare for them to code to a method incorrectly because the JavaDoc is spurious or misleading.

Taking again the baseball example, let’s look a bad attempt to document the `.getOPS()` method.

First attempt:

```
/**
     * Return the player's OPS.
     */
    public double getOPS() {
        ...
```

This is an example of wasting time typing. The programmer might as well have typed nothing at all, since “returning” was implied in “`get`...” and `OPS` remains undefined. Let’s try again.

Second attempt:

```
/**
     * Return the player's career OPS (On-base-plus-slugging)
     * statistic, defined as the player's on-base percentage
     * plus his slugging percentage.
     */
    public double getOPS() {
        ...
```

This is much more useful, at least, since it defines for a reader who may not be familiar with the more advanced Sabermetric stats what “OPS” even is. Still a few things missing, though. For one, the on-base percentage and slugging percentage are both defined on a 0.0-to-1.0 scale rather than a 0-to-100 scale, and so “percentage” is a very misleading (incorrect, actually) word. We don’t want to move away from standard baseball conventions, so we’ll keep the terms but then make the scale clear in a note in the JavaDoc.

<a id="batting-average" name="batting-average"></a> Speaking of standard baseball conventions...all the stats like batting average, slugging percentage, OPS, *etc.* are traditionally reported to exactly *three* decimal places. We say “Simpson is hitting .325,” not “Simpson is hitting .3257886442.” Another question that arises, then, is: do methods like `.getBattingAvg()` and `.getOPS()` return a figure rounded to the three decimal places of convention, or do they return hits-divided-by-at-bats (or whatever) with all possible precision? One can see advantages to doing it either way; the point here is that the JavaDoc must specify which it is.

Whether to document here what “on-base percentage” and “slugging percentage” themselves are is a judgment call. If there are other methods on the `Ballplayer` class specifically for those two stats, then it’s probably better to link to them in the `.getOPS()` JavaDoc rather than duplicate the text.

<a id="corner-case" name="corner-case"></a> Finally, you always have to ask yourself “what corner cases are there?” What scenarios might unfold that are unusual and need special treatment? Here, the important one turns out to be a ballplayer *with no at-bats.* In this case, both his on-base percentage and his slugging percentage will have a denominator of *zero*, which is an illegal mathematical operation. (“Zero hits divided by zero at bats” is not zero, but undefined.) Traditionally, players with no batting chances are reported as having a .000 batting average, slugging percentage, on-base percentage, *etc.*, so it makes sense for our method to do that here. When it does, though, it’s strictly speaking going beyond the definition of “successes divided by attempts” that all these averages are based on.

Answering all these questions adequately, then, leads to this JavaDoc:

Final attempt:

```
/**
 * Return the player's career OPS (On-base-plus-slugging) statistic,
 * defined as the player's on-base percentage plus his slugging 
 * percentage. On-base "percentage" is computed on a 0-to-1 scale,
 * not 0-to-100 (and slugging "percentage" is similar, though it can
 * be as high as 4.0 (all home runs)), so this method's return value
 * should not be interpreted as a "percentage" either.
 * 
 * Although OPS is typically reported to three decimal places, this
 * method will not perform any rounding to ensure that; full precision
 * to as many decimal places as the system allows will be reported.
 *
 * For <tt>Ballplayer</tt>s with zero plate appearances, this method
 * will return 0, not a divide-by-zero error.
 *
 * @return the player's career OPS statistic.
 */
public double getOPS() {
    ...
```

You may be thinking that the `@return` line at the end doesn’t really add anything useful. You would be correct. I included it only for completeness; in general, it’s fine to leave out redundant information. Some developers like to use the “`@`” tags religiously, while others like to put key information in the running text of the JavaDoc. This is a stylistic choice, and either way is okay. The crucial thing is that *the information has to be present somewhere.*

You also may be thinking that it’s tough to come up with all this stuff. You would also be correct about that. Once you see me explain that “zero plate appearances” is a non-obvious special case, or that it’s an open question whether the method would round to three decimal places, you can probably say “oh yeah, we’d better mention that detail.” Of course, the challenge is to recognize what those details are *before* they’re pointed out to you.

Honestly, I can think of no way to make this easier other than (1) practice, and (2) really truly trying to put yourself in the mindset of a new developer. It’s hard to pretend you’re someone else – and to momentarily, deliberately forget what you know – but it’s not impossible. And as I said earlier, it’s really the key to communication of all kinds.

<a id="important-dont-mention-implementation" name="important-dont-mention-implementation"></a>

#### Important: *don’t* mention implementation!

The most common error (and it is indeed an *error*) that I see students making when writing their method-level documentation is including implementation details in their description.

For instance, suppose our `Team` class had a method called `.add()` which could add a `Ballplayer` to the team. Here’s a very common, but also very wrong, way to write its JavaDoc:

```
/**
     * !WRONG! Include a new {@link Ballplayer} object in this
     * <tt>Team</tt> by adding it to this object's "players"
     * <tt>ArrayList</tt>.
     */
    public void add(Ballplayer bp) {
        ...
```

Do you see the problem? If you’ve learned anything in this book, I hope you do. *Our documentation has seriously violated encapsulation here*, and of course encapsulation is the whole freaking point of OOP.

Specifically, *users* of the `Team` class should neither know nor care *how* the `.add()` method does its work. They should neither know nor care whether there’s an `ArrayList`, or anything else, involved, let alone the name of a specific instance variable (which is “`players`,” apparently). They should only be told *what* the method does – what behavior to expect when it’s called.

There are two reasons for this. One, that implementation info is simply irrelevant to clients. if I’m writing code that instantiates and uses `Team` objects, I don’t need to know what its instance variables are, or anything else under the hood. It’s a distraction. Two, if we did reveal that information, we would be loudly advertising something that is subject to future change. Suppose we decided to store a `Team`’s `Ballplayer`s in a `Hashtable` instead of an `ArrayList`, or in some other object entirely? It would sure be awkward if we had baked into our public documentation the statement about “a `players` `ArrayList`”!

Here’s a correct version:

```
/**
     * !RIGHT! Add a new {@link Ballplayer} to this <tt>Team</tt>,
     * which will thereafter use it in single-game simulations and
     * include it in its aggregate statistics.
     *
     * Note that a <tt>Ballplayer</tt> can be a member of
     * <i>multiple</i> <tt>Team</tt>s, so calling this method on one
     * <tt>Team</tt> will not remove the player from any others.
     *
     * If the <tt>Ballplayer</tt> is already a member of this
     * <tt>Team</tt>, this method will have no effect.
     * 
     * <tt>Ballplayer</tt>s added to a <tt>Team</tt> can be later
     * removed from it via the {link Team#remove} method.
     */
    public void add(Ballplayer bp) {
        ...
```

The documentation is now chock-full of important information that a client of the `Team` class would need to know, and shows off nothing in the underwear drawer. The general rule here is: if something’s `private` (which certainly includes instance variables) *don’t* mention it in the JavaDoc.

One other similar rule is this: don’t make your method-level JavaDoc a step-by-step narration of what the method’s code is going to look like. Again, the purpose of the JavaDoc is to specify *what*, not *how*.

<a id="how-to-lose-a-battle-through-bad-documentation" name="how-to-lose-a-battle-through-bad-documentation"></a>

## 18.4 How to lose a battle through bad documentation

I’ll close this chapter – and book – with a somewhat humorous anecdote which was nevertheless deadly serious in its ramifications.

On the eve of the Civil War’s Battle of Fredericksburg, on December 11, 1862, General Ambrose Burnside was running the show for the Union. His northern soldiers outnumbered the Confederates almost two-to-one, and they had had months to prepare their crossing of the Rappanhannock river and the siege of the town. Abe Lincoln and the other civilian leaders of the north expected a great, perhaps decisive, victory.

Battles sometimes come down to small things. In this case, Burnside was so swamped with preparations the night before the battle that he had only one hour of sleep. That may explain the quality (or lack thereof) of his last-minute orders to his generals. Here’s an excerpt of what he wrote to Major General William Franklin in the wee hours of the morning:

<div class="center">

</div>

Franklin’s reaction, upon reading this note at 4am, could be described as: “***Huh??***”

If Burnside had had at least another few hours of sleep, he would doubtlessly have written more coherently about what he wanted. But without clear directions, and guided only by the above gibberish, Franklin couldn’t really figure out what to do. His troops floundered ineffectively most of the day. This helped produce 12,653 casualties, two mortally wounded Union generals, and an unprecedented disaster that came perilously close to ending the Civil War prematurely in favor of the South.

It just goes to show how absolutely crucial written communication can be. All the armies in the world – and all the Java coding chops in the world – will profit you nothing if you can’t effectively give instructions on how to use them.
