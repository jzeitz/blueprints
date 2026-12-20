# 15 Doing design (1 of 2)

This chapter marks a watershed of sorts. Up to this point, we’ve been doing **analysis** instead of **synthesis**. Analysis is when you look at something that already exists – a design diagram or a code snippet, say – and seek to understand it, usually by breaking it down into its constituent parts. Synthesis, on the other hand, is designing something that doesn’t already exist. Instead of scrutinizing a UML diagram, we’re creating a UML diagram; instead of examining a method, we’re writing a method.

Until now, I’ve presented you with example after example of classes and methods already written, and diagrams illustrating their various parts. But now it’s time to ask the question: “how do we figure out what the right classes and methods *are* in the first place?” It’s all well and good for someone to hand us `Ballplayer`, `Team`, and `Simulator` classes. But how did we know to create those particular classes? Why not `Pitch`, `Catch`, and `Hit`? Why not `FirstBaseman`, `Shortstop` and `Outfielder`, or `NationalLeague` and `AmericanLeague`?

Going from the general idea of a program to a list of classes is tricky. It’s as much an art as a science. It calls for intuition and imagination more than adherence to a set of rules. Nevertheless, there are principles that guide the selection of good classes, and we’ll talk about them in this chapter.

Of all the OO pioneers who weighed in on the question of how to arrive at a good design, the one who had the most influence on me was Rebecca Wirfs-Brock, who invented the technique called **responsibility-driven design**. I’m highly indebted to her, and recommend the original book authored by her and her colleagues.[^51]

<a id="discovering-the-design" name="discovering-the-design"></a>

[^51]: Wirfs-Brock, Wilkerson, Wiener, *Designing Object-Oriented Software.* Prentice Hall, 1991.

## 15.1 “Discovering the design”

I don’t know who first coined the phrase “discovering the design” (it certainly wasn’t me; it might have been Wirfs-Brock) but when I originally heard it my ears perked up. It sounded strangely paradoxical. “Design” was something one brought to the table and imposed on one’s world, right? Not something one found already there. “Design” seemed like a matter of *invention*, not *discovery*; it was surely something you did to a steam engine, not to a planet.

Yet hidden in this phrase is a powerful technique for OO design that attempts to *let the requirements speak for themselves.* One of Rebecca Wirfs-Brock’s great ideas was to begin with a written description of a software program in action, and to cull from the language clues as to what the “correct” classes are.

Let me immediately clarify that “correct” does not mean “there is one and only one ‘right’ set of classes” for a particular program. In fact, there are many such choices, some better than others, some downright awful. What we mean by “the correct classes” is a set of classes (and their corresponding inst vars and methods) that will:

- represent the domain well
- work seamlessly together
- be amenable to adaptation as the system requirements evolve
- distribute the responsibilities evenly among several classes
- neither duplicate nor omit important functionality

You get the picture. A good design is elegant, flexible, maintainable, and robust to change. Many choices of classes will not meet these goals. A few will. “The correct set of classes” means *any* set of classes that will do so reasonably well.

<a id="reqSpec" name="reqSpec"></a>

## 15.2 Straight from the horse’s mouth

Wirfs-Brock’s procedure is paraphrased in Figure [15.1](#fig-discovering). We have to somehow come up with a written description to kick things off. Often, a **requirements specification**[^52] has been authored by someone higher-up on our company’s food chain, and can be mined for much gold. Sometimes, we ourselves take a step back and bang out a few paragraphs that describe what users do and experience as they work with the system.

<figure id="fig-discovering">
<div class="callout">
<p>Start with a written description of the software, and:</p>
<ol>
<li>Identify all noun phrases.</li>
<li>Eliminate obviously bad ones:
<ol type="a">
<li>probable duplicates</li>
<li>nouns that aren’t instantiate-able</li>
<li>things you obviously wouldn’t represent</li>
<li>likely <em>attributes</em> of a class, not classes themselves</li>
</ol></li>
<li>The remaining ones are your <strong>candidate classes</strong>. See which of them “feel right.” Identify what each one <strong>knows</strong> and can <strong>do</strong>.</li>
</ol>
</div>
<figcaption><strong>Figure 15.1: </strong>Procedure for “discovering the design.”</figcaption>
</figure>

The essential point is that the requirements themselves speak loudly about what classes would be appropriate for the program it describes. Let’s see how.

<a id="nouns-and-only-nouns" name="nouns-and-only-nouns"></a>

[^52]: Sometimes called a “req spec” – pronounced “reck speck.”

### 15.2.1 Nouns, and only nouns

If you flash back to *Schoolhouse Rock* or *Sesame Street*, you’ll remember your grammatical parts of speech and realize that a **noun** is the right kind of word for a class name. Every object (and therefore the class it’s an instance of) is a “person, place, or thing,” not an action word, modifier, or anything else.

Further, not just not any old noun will do. Consider the list in Figure [15.2](#fig-nouns): these are all nouns, but only *one* makes a valid class name. Can you find it?

<figure id="fig-nouns">
<div class="boxed">
<ul class="word-list columns-3">
<li>happiness</li>
<li>Beyoncé</li>
<li>oxygen</li>
<li>crocodile</li>
<li>teamwork</li>
<li>width</li>
<li>communism</li>
<li>recreation</li>
<li>London</li>
</ul>
</div>
<figcaption><strong>Figure 15.2: </strong>All nouns...but not all good class names.</figcaption>
</figure>

I claim the only legit class name in this list is <u><em>crocodile</em></u>. Here’s why. First, some of these entries are “proper nouns” which means they refer to specific instances of things, rather than categories. In English, we almost always use *capital letters* to denote proper nouns, which means when you see “Beyoncé” and “London” you can immediately roll your eyes and move on.

<a id="instantiation" name="instantiation"></a> Second, most of the other nouns aren’t *instantiate-able*. Here’s the litmus test for whether a noun is instantiate-able: can you meaningfully put the word “a” (or “an”) before it? And can you meaningfully make it plural and put a number (like thirteen) before it?

Clearly not. All of these phrases are plainly ridiculous:

- four happinesses (?)
- eleven oxygens[^53] (?)
- a teamwork (?)
- a communism (?)
- nineteen recreations (?)

Remember, the only thing we ever really do to a class is make instances of it, to which we can do things. If you can’t imagine a “`new Communism()`” or “an `ArrayList` of `Happiness`es,” it has no business being a class.

The closest contender to crocodile is the word *width*. There may be cases where this is a sensible class, but the reason I discard it is that a width is almost certainly a *modifier* of some other object, rather than an object itself. One could imagine `Building`, `Image`, and `Rectangle` objects that all had an instance variable called `width`; it’s harder to imagine “a width” as an entity in its own right, with its own properties and operations.

[^53]: One could imagine a chemical analysis program that dealt with oxygen atoms, among other things, and I’ve heard chemists speak loosely of things like “an extra oxygen” or say “that molecule has five oxygens.” I still like `OxygenAtom` much, much better as a class name even here, though.

#### Noun phrases

By the way, it’s often the case that instead of a bare noun, we use a **noun phrase** as a class name. A noun phrase is simply a noun with one or more modifiers. “Grizzly bear,” “chess tournament,” and “public liberal arts college” are examples.

#### Singular, not plural

Finally, it should hardly be worth stating that all class names must be **singular**, not plural. I don’t work in “a buildings,” but a *building*; and nobody has “a dogs” as a pet. When we instantiate an object, we’re going to say “`Crocodile alice = new Crocodile()`”, not “`Crocodiles alice = new Crocodiles()`”.

<a id="carrying-out-the-process" name="carrying-out-the-process"></a>

## 15.3 Carrying out the process

**1. Identify all noun phrases.** Okay. We begin our semi-automated process of deriving class names by starting with a written description of the program’s requirements. Here’s a short example:

<div class="boxed requirements" id="blockRequirements1">
<p>A bicycle store needs to manage its inventory. Shipments of various models of bicycles are received every week from its suppliers, and customers place individual orders for bikes and other accessories from the store. The store manager must be able to place orders from vendors, maintain contact information so they can be confirmed or canceled, and view lists of the incoming products and their expected arrival dates. The manager also must be able to record multi-item orders from individual customers, accept and record down payments, and track inventory levels to ensure that enough items are ordered to satisfy customer demand.</p>
</div>

Rebecca Wirfs-Brock’s process from Figure [15.1](#fig-discovering) calls for sifting through the requirements description and *circling all noun phrases*. Unless it’s an exact duplicate of one that previously occurred, be conservative and circle every one. It would be a good exercise for you to do this yourself in the box above, and then compare with my answer:

<div class="boxed requirements">
<p>A <mark class="noun">bicycle store</mark> needs to manage its <mark class="noun">inventory</mark>. <mark class="noun">Shipments</mark> of various <mark class="noun">models</mark> of <mark class="noun">bicycles</mark> are received every <mark class="noun">week</mark> from its <mark class="noun">suppliers</mark>, and <mark class="noun">customers</mark> place <mark class="noun">individual orders</mark> for <mark class="noun">bikes</mark> and other <mark class="noun">accessories</mark> from the <mark class="noun">store</mark>. The <mark class="noun">store manager</mark> must be able to place <mark class="noun">orders</mark> from <mark class="noun">vendors</mark>, maintain <mark class="noun">contact information</mark> so they can be confirmed or canceled, and view <mark class="noun">lists</mark> of the <mark class="noun">incoming products</mark> and their <mark class="noun">expected arrival dates</mark>. The <mark class="noun">manager</mark> also must be able to record <mark class="noun">multi-item orders</mark> from <mark class="noun">individual customers</mark>, accept and record <mark class="noun">down payments</mark>, and track <mark class="noun">inventory levels</mark> to ensure that enough <mark class="noun">items</mark> are ordered to satisfy <mark class="noun">customer demand</mark>.</p>
</div>

This is the raw material for the rest of the process. If we make everything singular and lower-case, this leaves us with the following list:

<ul class="word-list columns-3">
<li><span class="sans-serif">bicycle store</span></li>
<li><span class="sans-serif">inventory</span></li>
<li><span class="sans-serif">shipment</span></li>
<li><span class="sans-serif">model</span></li>
<li><span class="sans-serif">bicycle</span></li>
<li><span class="sans-serif">week</span></li>
<li><span class="sans-serif">supplier</span></li>
<li><span class="sans-serif">customer</span></li>
<li><span class="sans-serif">individual order</span></li>
<li><span class="sans-serif">bike</span></li>
<li><span class="sans-serif">accessory</span></li>
<li><span class="sans-serif">store</span></li>
<li><span class="sans-serif">store manager</span></li>
<li><span class="sans-serif">order</span></li>
<li><span class="sans-serif">vendor</span></li>
<li><span class="sans-serif">contact information</span></li>
<li><span class="sans-serif">list</span></li>
<li><span class="sans-serif">incoming product</span></li>
<li><span class="sans-serif">expected arrival date</span></li>
<li><span class="sans-serif">manager</span></li>
<li><span class="sans-serif">multi-item order</span></li>
<li><span class="sans-serif">individual customer</span></li>
<li><span class="sans-serif">down payment</span></li>
<li><span class="sans-serif">inventory level</span></li>
<li><span class="sans-serif">item</span></li>
<li><span class="sans-serif">customer demand</span></li>
</ul>

**2a. Eliminate probable duplicates.** According to Figure [15.1](#fig-discovering), the next step is to eliminate likely duplicates. Obviously things like “bicycle” and “bike” refer to the same conceptual entity; we’re hardly going to have a `Bicycle` class and a separate `Bike` class in our program!

This isn’t always 100% straightforward, but it’s usually 99% so. Different synonyms and turns of phrase are pretty easy to detect. I think we can be pretty safe boiling this list down into a slightly smaller one, where duplicates are shown:

<ul class="word-list columns-2">
<li><span class="sans-serif">bicycle store (== store)</span></li>
<li><span class="sans-serif">inventory</span></li>
<li><span class="sans-serif">shipment</span></li>
<li><span class="sans-serif">model</span></li>
<li><span class="sans-serif">bicycle (== bike)</span></li>
<li><span class="sans-serif">week</span></li>
<li><span class="sans-serif">supplier (== vendor)</span></li>
<li><span class="sans-serif">customer (== individual customer)</span></li>
<li><span class="sans-serif">individual order (== order == multi-item order)</span></li>
<li><span class="sans-serif">accessory</span></li>
<li><span class="sans-serif">store manager (== manager)</span></li>
<li><span class="sans-serif">contact information</span></li>
<li><span class="sans-serif">list</span></li>
<li><span class="sans-serif">incoming product</span></li>
<li><span class="sans-serif">expected arrival date</span></li>
<li><span class="sans-serif">down payment</span></li>
<li><span class="sans-serif">inventory level</span></li>
<li><span class="sans-serif">item</span></li>
<li><span class="sans-serif">customer demand</span></li>
</ul>

The choice of which synonym to retain is mostly aesthetic. All other things being equal, I usually choose the shorter one.

**2b. Eliminate nouns that aren’t instantiate-able.** Now we apply our test: “can we put ‘a/an’ or a number before the noun phrase, and have it make sense?”

Actually almost all of these remaining entries pass that test, with the exception of <span class="sans-serif">customer demand</span>, and possibly <span class="sans-serif">contact information</span>. While one could indeed envision “four or five customer demands” in other contexts, it’s pretty clear from the text that this is being used as an abstract concept, not an individual object. “Contact information” is a closer call, but by inspecting the requirements again, we can see that this is really an attribute of <span class="sans-serif">vendor/supplier</span>. We’ll therefore strike the idea of a “`ContactInformation`” class. We’re now down to:

<ul class="word-list columns-3">
<li><span class="sans-serif">store</span></li>
<li><span class="sans-serif">inventory</span></li>
<li><span class="sans-serif">shipment</span></li>
<li><span class="sans-serif">model</span></li>
<li><span class="sans-serif">bicycle</span></li>
<li><span class="sans-serif">week</span></li>
<li><span class="sans-serif">supplier</span></li>
<li><span class="sans-serif">customer</span></li>
<li><span class="sans-serif">order</span></li>
<li><span class="sans-serif">accessory</span></li>
<li><span class="sans-serif">manager</span></li>
<li><span class="sans-serif">list</span></li>
<li><span class="sans-serif">incoming product</span></li>
<li><span class="sans-serif">expected arrival date</span></li>
<li><span class="sans-serif">down payment</span></li>
<li><span class="sans-serif">inventory level</span></li>
<li><span class="sans-serif">item</span></li>
</ul>

**2c. Eliminate things you obviously wouldn’t represent.** When you look at some of these surviving noun phrases, you scratch your head. Would we really have a “`Week`” class? Surely not. Also, although this program will no doubt be used by the manager of a store, does it really make sense to represent the `Manager` as an object? We’ll cross out both of these.

**2d. Eliminate likely *attributes* of a class.** Things are getting a bit more subjective, but some of these remaining nouns definitely seem “too small” to be their own classes. Consider <span class="sans-serif">expected arrival date</span>. Surely this is better modeled as a property of an order, rather than as its own individual object. The same could be said for <span class="sans-serif">down payment</span> and <span class="sans-serif">inventory level</span>. Generally speaking, noun phrases that seem to refer to bits of data that have an obvious “home” in another class ought to be modeled as inst vars, not classes.

So now here’s all that remains:

<ul class="word-list columns-2">
<li><span class="sans-serif">store</span></li>
<li><span class="sans-serif">inventory</span></li>
<li><span class="sans-serif">shipment</span></li>
<li><span class="sans-serif">model</span></li>
<li><span class="sans-serif">bicycle</span></li>
<li><span class="sans-serif">supplier</span></li>
<li><span class="sans-serif">customer</span></li>
<li><span class="sans-serif">order</span></li>
<li><span class="sans-serif">accessory</span></li>
<li><span class="sans-serif">list</span></li>
<li><span class="sans-serif">incoming product</span></li>
<li><span class="sans-serif">item</span></li>
</ul>

<a id="candidate-class" name="candidate-class"></a> We dub these our **candidate classes**, which essentially means “those noun phrases which each have a very good chance of actually turning into a class in our program.” We’re not 100% committed to them yet, but they pass muster enough to deserve a deep think.

**3a. See which of the remaining ones “feel right.”** We’ve come a long way semi-mechanically. Now it’s time to allow ourselves the luxury of turning over in our minds each candidate class, “trying it on,” so to speak.

It’s here that a clear picture of our software system emerges. When I look at the ten candidate classes, here’s what comes to mind:

- First, and most importantly, I realize that the word “order” was used in *two different ways* in the requirements description. You may have actually noticed this earlier when we scratched out “expected arrival date” and “down payment” in step 2d. Those were both aspects of an order...but what *sort* of order? If we go back to the Bible (the req spec) we see these two phrases:

  > <span class="sans-serif">“...customers place individual orders for bikes and other accessories from the store...”</span>

  and

  > <span class="sans-serif">“...The store manager must be able to place orders from vendors...”</span>

  Aha! Different beasts entirely. One is something Mrs. Jamison places with *us*; the other is something *we* place with Schwinn, Inc.

  This sort of post-noun-phrase-stage epiphany isn’t uncommon. English words are used in a variety of ways, which makes them versatile and suggestive, yet imprecise. Here, we clearly have two different notions of “order”: (1) a contract for delivery from one of our big suppliers like Trek or Cannondale (which might include a dozen bikes or more), and (2) a customer’s reservation of a particular model/color/style of bike, which he or she is anxiously waiting to take home for its first ride. More succinctly: one kind we buy, and the other kind we sell.

  We’re going to have to invent at least one noun phrase of our own here, since the req spec author double-dipped on the word “order”; perhaps we’ll call the first one a `PurchaseOrder` and the second one a `CustomerRequest`. (In situations like this, I think it’s better to *avoid* using the original word altogether, since it was ambiguous to begin with and therefore may encourage confusion down the road.)

- Second, I notice that some of these nouns have overlapping meanings, and I sense that *inheritance* might be applicable. In particular, consider these four noun phrases:

  > <span class="sans-serif">bicycle · accessory · incoming product · item</span>

  These clearly all refer to things that can be purchased. When we go back to the Bible, we see that the modifier “<span class="sans-serif">incoming</span>” on <span class="sans-serif">product</span> really refers to the temporary state of a product (*i.e.*, one in transit from a supplier), not a fundamentally distinct kind of thing. So I’m going to be bold, ditch “incoming,” and make these two assertions:

  1. <span class="sans-serif">item == product</span>
  2. <span class="sans-serif">bicycle</span> and <span class="sans-serif">accessory</span> are two different kinds (subclasses) of <span class="sans-serif">item</span>

With these changes, our list is now:

<ul class="word-list columns-2">
<li><span class="sans-serif">store</span></li>
<li><span class="sans-serif">inventory</span></li>
<li><span class="sans-serif">shipment</span></li>
<li><span class="sans-serif">model</span></li>
<li><span class="sans-serif">bicycle</span> (subclass of <span class="sans-serif">item</span>)</li>
<li><span class="sans-serif">supplier</span></li>
<li><span class="sans-serif">customer</span></li>
<li><span class="sans-serif">purchase order</span></li>
<li><span class="sans-serif">customer request</span></li>
<li><span class="sans-serif">accessory</span> (subclass of <span class="sans-serif">item</span>)</li>
<li><span class="sans-serif">list</span></li>
<li><span class="sans-serif">item</span></li>
</ul>

**3b. Identify what each one *knows* and can *do*.**

As you’ll recall from Chapter [2](02_the_software_crisis_and_encapsulation.md), a well-conceived class combines both **state** and related **behavior**. This is the cornerstone of good object-oriented design.

Hence at this stage, we apply this litmus test to the candidate classes that remain. One tool to facilitate this procedure is creating a set of **CRC cards**, which stands for “Class, Responsibilities, Collaborations.” The idea is for your design team to create a literal 3×5 card for each candidate class, put them on a flat workspace so you can move them around and compare and group them, and see whether they seem to fit into a cohesive whole.

The **Class** for each card is just the class name (which can be fluid as you try to zero in on the best name). The **Responsibilities** include the state (“what an object of that type knows”) and the behavior (“what an object can do”), which I usually designate in separate sections. Finally, the **Collaborations** are the other classes the class is likely to work closely with to accomplish its job.

If you try to make a CRC card for a class, and have trouble coming up with appropriate contents (particularly the Responsibilities section), that’s a red flag that perhaps this isn’t a good class after all.

Let’s start at the top.

<a id="bikeCRC1" name="bikeCRC1"></a>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Shipment</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">which vendor is delivering it</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">which purchase order it is fulfilling</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">the expected arrival date</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">the items in each shipment</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">receive and add to inventory</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">cancel</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">update status</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>PurchaseOrder</code>, <code>Item</code>, <code>Inventory</code>, <code>Supplier</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

Our `Shipment` class looks like a good one. It clearly bears the hallmarks of good OO design: it has state (information about what’s in the shipment, when it’s due, and who it’s from) and associated behavior (accept it, cancel it, get an updated status).

You might be thinking, “that’s great, Stephen, but how did you know what to write in that box?” I admit it’s not a turn-the-crank process. This is part of the design process that’s art, not science. Basically, though, you have to try to create a little egocentric world in your mind, the center of which is the class in question.

Here, I said to myself, “let’s view the entire world through the lens of a Shipment. First, in the real world, what ought a shipment to ‘*know*’?” The answer is things that relate directly to that shipment. The items it should contain and the expected date of receipt are good examples. The number of bicycles in the store is not, nor is a customer’s contact information. Then, I asked “in the real world, what *actions* pertain to a shipment?” The main one, of course, is to receive that shipment, which involves paying for it and adding the items to the store. We also might ask the supplier for an update if the shipment is past date, or even decide to cancel it and go with another vendor if it’s taking too long.

The important thing here isn’t to get all the “knows” and “cans” 100% right – things will evolve as our understanding evolves. It’s more important to recognize that there *are* clear “knows” and “cans” for this class, which certifies it as a bona fide entity within our object-oriented system.

The “Collaborates:” list consists of those other classes we’ve identified as likely co-participants in various system functions. A `Shipment` is related to a `PurchaseOrder`, of course, since the former is the fulfillment of the latter. Its also comprised of `Item`s, and will need to update the `Inventory` levels when it arrives. It may need to call methods directly on the `Supplier` class in the case where updates or cancellations are necessary. Often the collaborations list just helps us organize our thoughts (and our 3×5 cards) by grouping related classes together.

Let’s walk through a couple of other CRC cards.

<a id="bikeCRC2" name="bikeCRC2"></a>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Accessory</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">its name</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its manufacturer</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its part #</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its cost</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its compatible bicycle models</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">purchase</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">find quantity in stock</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">add to customer request</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>CustomerRequest</code>, <code>Model</code>, <code>Inventory</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

An `Accessory` – which we’ve tentatively identified as a subclass of `Item` – has attributes like name and cost, and also knows which bike models (if any) it is compatible with. This prevents a customer from ordering the wrong kind of bike seat or fender for a particular bicycle, for instance. It can also be purchased (duh), either on the spot or as part of a special customer order. It can also provide its quantity information by interfacing with the `Inventory` class. Speaking of which...

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Inventory</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">the quantity of each item in the store</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">add items when shipments arrive</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">remove items when purchases are made</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">find quantity in stock</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Item</code> (and subclasses)</td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

I smell a Singleton. Our store is likely going to have a single `Inventory` object which can be used to query and update its item quantities.

By the way, you may have noticed that one of the “Can” items – “find quantity in stock” – was listed on the CRC card for both `Accessory` and `Inventory`. This isn’t wrong; probably an `Accessory` object, when asked for its current quantity, will turn around and query the `Inventory` singleton to produce that answer. We’ve discovered a key shared function between classes.

That’s the inventory of the store, and now for the `Store` itself:

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Store</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">its inventory</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">?</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Inventory</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

If we didn’t realize it before, this is the moment when we discover that our `Store` class is weak sauce. Turns out there really isn’t anything for a `Store` object to know or do, other than manage its inventory, which of course is the job of the `Inventory` class. The CRC card process revealed a false infiltrator, and we discard (literally) the `Store`.

You get the idea. I’ll leave the other CRC cards as an exercise for the reader. Remember, there are no hard-and-fast right answers to this process: many different designs are possible, and it’s only important to get a set of classes that are cohesive, modular, encapsulated, and work well together.

<a id="a-longer-example" name="a-longer-example"></a>

## 15.4 A longer example

Figure [15.3](#fig-uno) gives a second, longer example of a req spec. We’ll develop this example in the remainder of this chapter and in the next one. In particular, it involves a non-trivial inheritance hierarchy.

First, test yourself on identifying noun phrases, and see if you find the same ones marked in Figure [15.4](#fig-unoNouns).

<figure id="fig-uno">
<div class="boxed requirements" id="blockRequirements2">
<p>To test his intro student’s algorithmic development skills, a professor is developing an Uno!® simulation program. The simulator simulates a number of consecutive Uno games, each of which has four players participating in it. Students write their own Player classes, which are called by the simulator in order to play cards and call colors after wilds are played.</p>
<p>Uno is a game played with a special deck of cards of various types. Most cards have a color (red, blue, yellow, or green) and feature either a number on them (from 0 to 9) or else a special action (like “reverse,” “skip,” <em>etc.</em>) Some cards are “wild” cards, which do not have any particular color, and thus can be played at any time.</p>
<p>When play begins, the deck is shuffled, cards are dealt to each player’s hand, and one card is turned face up in the middle of the virtual table, called the “up card.” Each player in turn gets a chance to play, by playing a card from their hand on top of the up card. That up card is then replaced by the new up card. If the deck is ever exhausted (<em>i.e.</em>, runs out of cards) the discarded cards are reshuffled and placed beside the up card to be drawn anew. The object of the game is to be the first player to “go out” by playing all cards from your hand.</p>
<p>In order to be legally played, a card must match according to certain rules (either the color of the card played, or the rank of the card played, must match the up card.) Some cards have special effects, involving reversing the direction of play, skipping over player’s turns, or causing unfortunate players to have to draw additional cards from the deck.</p>
<p>When one player wins a round, he/she gets awarded points based on the cards remaining in other players’ hands. Each type of card has “forfeit cost,” or point value that determines how much it is worth. As it runs, the simulator maintains the cumulative scores of the players as they each win games, so that at the end of 50,000 games, an overall winner can be declared.</p>
</div>
<figcaption><strong>Figure 15.3: </strong>The requirements specification for a game simulator.</figcaption>
</figure>

<figure id="fig-unoNouns">
<div class="boxed requirements">
<p>To test his <mark class="noun">intro student</mark>’s algorithmic development <mark class="noun">skills</mark>, a <mark class="noun">professor</mark> is developing an <mark class="noun">Uno simulation program</mark>. The <mark class="noun">simulator</mark> simulates a number of consecutive <mark class="noun">Uno games</mark>, each of which has four <mark class="noun">players</mark> participating in it. <mark class="noun">Students</mark> write their own <mark class="noun">Player classes</mark>, which are called by the simulator in order to play <mark class="noun">cards</mark> and call <mark class="noun">colors</mark> after <mark class="noun">wilds</mark> are played.</p>
<p>Uno is a <mark class="noun">game</mark> played with a special <mark class="noun">deck</mark> of cards of various <mark class="noun">types</mark>. Most cards have a color (red, blue, yellow, or green) and feature either a <mark class="noun">number</mark> on them (from 0 to 9) or else a special <mark class="noun">action</mark> (like “reverse,” “skip,” <em>etc.</em>) Some cards are <mark class="noun">“wild” cards</mark>, which do not have any particular color, and thus can be played at any <mark class="noun">time</mark>.</p>
<p>When play begins, the deck is shuffled, cards are dealt to each player’s <mark class="noun">hand</mark>, and one card is turned face up in the middle of the <mark class="noun">virtual table</mark>, called the “<mark class="noun">up card</mark>.” Each player in turn gets a <mark class="noun">chance</mark> to play, by playing a card from their hand on top of the up card. That up card is then replaced by the new up card. If the deck is ever exhausted (<em>i.e.</em>, runs out of cards) the <mark class="noun">discarded cards</mark> are reshuffled and placed beside the up card to be drawn anew. The <mark class="noun">object</mark> of the game is to be the first player to “go out” by playing all cards from your hand.</p>
<p>In order to be legally played, a card must match according to certain <mark class="noun">rules</mark> (either the color of the card played, or the <mark class="noun">rank</mark> of the card played, must match the up card.) Some cards have <mark class="noun">special effects</mark>, involving reversing the <mark class="noun">direction of play</mark>, skipping over player’s <mark class="noun">turns</mark>, or causing <mark class="noun">unfortunate players</mark> to have to draw additional cards from the deck.</p>
<p>When one player wins a <mark class="noun">round</mark>, he/she gets awarded <mark class="noun">points</mark> based on the cards remaining in other players’ hands. Each type of card has “<mark class="noun">forfeit cost</mark>,” or <mark class="noun">point value</mark> that determines how much it is worth. As it runs, the simulator maintains the <mark class="noun">cumulative scores</mark> of the players as they each win games, so that at the end of 50,000 games, an overall <mark class="noun">winner</mark> can be declared.</p>
</div>
<figcaption><strong>Figure 15.4: </strong>Noun phrases.</figcaption>
</figure>

Our mechanical noun phrase extraction produces this list:

<ul class="word-list columns-3">
<li><span class="sans-serif">intro student</span></li>
<li><span class="sans-serif">skill</span></li>
<li><span class="sans-serif">professor</span></li>
<li><span class="sans-serif">Uno simulation program</span></li>
<li><span class="sans-serif">simulator</span></li>
<li><span class="sans-serif">Uno game</span></li>
<li><span class="sans-serif">player</span></li>
<li><span class="sans-serif">student</span></li>
</ul>

`Player` <span class="sans-serif">class</span>

<span class="sans-serif">card</span>

<span class="sans-serif">color</span>

<span class="sans-serif">wild</span>

<span class="sans-serif">game</span>

<span class="sans-serif">deck</span>

<span class="sans-serif">type</span>

<span class="sans-serif">number</span>

<span class="sans-serif">“wild” card</span>

<span class="sans-serif">time</span>

<span class="sans-serif">hand</span>

<span class="sans-serif">virtual table</span>

<span class="sans-serif">“up” card</span>

<span class="sans-serif">chance</span>

<span class="sans-serif">discarded card</span>

<span class="sans-serif">object</span>

<span class="sans-serif">rule</span>

<span class="sans-serif">rank</span>

<span class="sans-serif">special effect</span>

<span class="sans-serif">direction of play</span>

<span class="sans-serif">turn</span>

<span class="sans-serif">unfortunate player</span>

<span class="sans-serif">round</span>

<span class="sans-serif">point</span>

<span class="sans-serif">“forfeit cost”</span>

<span class="sans-serif">point value</span>

<span class="sans-serif">cumulative score</span>

<span class="sans-serif">winner</span>

Note that this req spec somewhat unusually refers to a specific object-oriented *class* (`Player`) which will of course become one of our actual classes in the end.

**2a. Eliminate probable duplicates.** After eliminating likely duplicates, our list is shrunk to:

<ul class="word-list columns-3">
<li><span class="sans-serif">student</span></li>
<li><span class="sans-serif">skill</span></li>
<li><span class="sans-serif">professor</span></li>
<li><span class="sans-serif">simulator</span></li>
<li><span class="sans-serif">game</span></li>
<li><span class="sans-serif">player</span></li>
<li><span class="sans-serif">card</span></li>
<li><span class="sans-serif">color</span></li>
<li><span class="sans-serif">“wild” card</span></li>
<li><span class="sans-serif">deck</span></li>
<li><span class="sans-serif">type</span></li>
<li><span class="sans-serif">number</span></li>
<li><span class="sans-serif">time</span></li>
<li><span class="sans-serif">hand</span></li>
<li><span class="sans-serif">virtual table</span></li>
<li><span class="sans-serif">“up” card</span></li>
<li><span class="sans-serif">chance</span></li>
<li><span class="sans-serif">object</span></li>
<li><span class="sans-serif">rule</span></li>
<li><span class="sans-serif">rank</span></li>
<li><span class="sans-serif">special effect</span></li>
<li><span class="sans-serif">direction of play</span></li>
<li><span class="sans-serif">turn</span></li>
<li><span class="sans-serif">point</span></li>
<li><span class="sans-serif">“forfeit cost”</span></li>
<li><span class="sans-serif">cumulative score</span></li>
</ul>

An interesting decision here involved the terms <span class="sans-serif">game</span> and <span class="sans-serif">round</span>. The former is used in a couple of different senses: Uno itself is a “game,” yet the word “game” is also used to mean a single deal of the cards, at the end of which one player goes out. Curiously, there’s no noun in the description for “the overall match” which comprises 50,000 games. We may find we need such a class. In any event, I scratched <span class="sans-serif">round</span> in favor of <span class="sans-serif">game</span> in the list above.

**2b. Eliminate nouns that aren’t instantiate-able.** After getting rid of the non-instantiate-able stuff, we shrink further to:

<ul class="word-list columns-3">
<li><span class="sans-serif">student</span></li>
<li><span class="sans-serif">professor</span></li>
<li><span class="sans-serif">simulator</span></li>
<li><span class="sans-serif">game</span></li>
<li><span class="sans-serif">player</span></li>
<li><span class="sans-serif">card</span></li>
<li><span class="sans-serif">color</span></li>
<li><span class="sans-serif">“wild” card</span></li>
<li><span class="sans-serif">deck</span></li>
<li><span class="sans-serif">type</span></li>
<li><span class="sans-serif">number</span></li>
<li><span class="sans-serif">hand</span></li>
<li><span class="sans-serif">virtual table</span></li>
<li><span class="sans-serif">“up” card</span></li>
<li><span class="sans-serif">rank</span></li>
<li><span class="sans-serif">special effect</span></li>
<li><span class="sans-serif">direction of play</span></li>
<li><span class="sans-serif">turn</span></li>
<li><span class="sans-serif">point</span></li>
<li><span class="sans-serif">“forfeit cost”</span></li>
<li><span class="sans-serif">cumulative score</span></li>
</ul>

It’s worth drawing attention here to the noun “<span class="sans-serif">rule</span>,” which I discarded. I find that many students’ inclination is to keep <span class="sans-serif">rule</span> as a class, whereas I think the description makes it clear that “rules in general, according to which the game is played” is what’s intended. And that would steer us away from instantiating some number of `Rule` objects.

**2c. Eliminate things you obviously wouldn’t represent.** The only ones I got rid of on this step were (ironically) <span class="sans-serif">student</span> and <span class="sans-serif">professor</span>. Nothing personal.

**2d. Eliminate likely *attributes* of a class.** I think you’ll agree that <span class="sans-serif">color</span>, <span class="sans-serif">type</span>, <span class="sans-serif">number</span>, and <span class="sans-serif">rank</span> are best suited as attributes of a `Card` class, not as classes in their own right. Too, <span class="sans-serif">direction of play</span> – which is simply “clockwise” or “counter-clockwise” – seems like a property of the <span class="sans-serif">game</span>. Similar thinking leads to deleting <span class="sans-serif">point</span> and <span class="sans-serif">cumulative score</span> (attributes of the `Player`s) and <span class="sans-serif">forfeit cost</span> (an attribute of a `Card`.) We’re now left with only:

<ul class="word-list columns-3">
<li><span class="sans-serif">simulator</span></li>
<li><span class="sans-serif">game</span></li>
<li><span class="sans-serif">player</span></li>
<li><span class="sans-serif">card</span></li>
<li><span class="sans-serif">“wild” card</span></li>
<li><span class="sans-serif">deck</span></li>
<li><span class="sans-serif">hand</span></li>
<li><span class="sans-serif">virtual table</span></li>
<li><span class="sans-serif">“up” card</span></li>
<li><span class="sans-serif">special effect</span></li>
<li><span class="sans-serif">turn</span></li>
</ul>

**3a. See which of the remaining ones “feel right.”** This is honestly a pretty darn good list. If I were to nitpick it further, I’d probably say that <span class="sans-serif">“up” card</span> will probably turn out to be an instance variable of *type* `Card`, rather than its own class. I’d wager that <span class="sans-serif">turn</span> doesn’t end up being a full-blown class either, since “whose turn it is” is better served with an inst var.

The <span class="sans-serif">“wild” card</span> noun phrase is quite literally going to become a wild card for us, as we’ll discover in the next chapter. It conceals what is really going to be a deep inheritance hierarchy, in which the different types of cards are all subclasses of `Card`. This is where the <span class="sans-serif">special effect</span>s come into play as well – in the end, I didn’t model this as its own class, but rather embedded the functionality into the `Card` subclasses. Either way’s okay, though.

**3b. Identify what each one *knows* and can *do*.** I’ll sign off this chapter by taking a crack at CRC cards for some of the classes that are going to survive the whole design vetting. These are quality classes that will ensure a solid design that’s robust for the present and the future!

<a id="unoCRC1" name="unoCRC1"></a>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Simulation</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">the name of each player</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">the <code>Player</code> subclass for each player</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">how many total games to simulate</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">how many games have been played so far</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">play some number of games and compute final scores</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Game</code>, <code>Player</code> (and subclasses)</td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Card</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">its type</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its color (if applicable)</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its number (if applicable)</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">its “forfeit cost”</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">whether it can be legally played on an up card</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">whether the player who played it can call a new color</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">perform any special effect appropriate to its type</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Hand</code>, <code>Deck</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Deck</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">the contents of a standard Uno deck</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">which face-down cards it contains, in order</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">which face-up cards have been discarded</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">draw a new card</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">reshuffle (when empty)</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Card</code> (and subclasses)</td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Game</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">which player’s turn it is</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">the current direction of play</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">start a simulation of a single Uno game</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">advance to the next player</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">reverse the direction</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">observe the end of the game, and report scores</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Player</code> (and subclasses), <code>Hand</code>, <code>Deck</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Hand</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">which cards are being held</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">defer to its controlling <code>Player</code> object to choose a card</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">defer to its controlling <code>Player</code> object to call a color</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">add a card (when the player must draw)</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">count the “forfeit costs” of all its cards</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Player</code> (and subclasses), <code>Card</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>

<a id="unoCRC2" name="unoCRC2"></a>

<table>
<thead>
<tr>
<th style="text-align: left;"><code>Player</code>:</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><table>
<tbody>
<tr>
<td style="text-align: right;"><em>Knows</em>:</td>
<td style="text-align: left;">its hand</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">all cards that have been played since last shuffle</td>
</tr>
<tr>
<td style="text-align: right;"><em>Can</em>:</td>
<td style="text-align: left;">select which card to play on the “up card”</td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: left;">choose a color to call immediately after playing a wild</td>
</tr>
<tr>
<td style="text-align: right;"><em>Collaborates</em>:</td>
<td style="text-align: left;"><code>Card</code>, <code>Game</code></td>
</tr>
</tbody>
</table></td>
</tr>
</tbody>
</table>
