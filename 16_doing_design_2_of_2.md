# 16 Doing design (2 of 2)

<a id="the-two-domains" name="the-two-domains"></a>

## 16.1 The two domains

Before we dive back in and complete our two examples from last chapter, let me make an observation about the classes in an OO program. They tend to come from two different sources. We call these two categories “the **problem domain**” and “the **solution domain**.”

The problem domain provides classes that relate to the *problem* the program is designed to solve. A key give-away of a problem domain class is that the user herself recognizes the term used. She thinks of that entity as central in what the system does/is.

For instance, in an eBay type application, classes like `Bid`, `Auction`, `Item`, `Seller`, and `Buyer` are all from the problem domain. eBay users think about, and talk about, these very concepts when they think about the system, even if “code” never crosses their mind.

The other source of classes is the solution domain, which consists of supportive classes that don’t really represent things about the problem itself, but which are necessary to solve the problem. Suppose an email application had a `SMTPServer` class. This would represent a connection to a piece of hardware that acted as a SMTP (Simple Mail Transfer Protocol) server to deliver electronic mail. Is this class’s functionality necessary to send email, as the email application needs to do? Yes. But does an everyday email user think about “SMTP Servers” being involved? Likely not. The same could be said of classes like “`DatabaseConnection`,” “`MessageListener`,” and “`LoginPane`.” These classes all perform critical supporting functions and therefore are vital to the operation of the system. At the same time, though, we recognize that they are tangential to the main purpose of the system as the user sees it: users of Wikipedia don’t think in terms of “database connections,” nor email users of “message listeners,” nor Spotify users of the “login panes” in their UI. So we relegate those classes to a different realm of sorts; one that contains classes to perform functions, not to represent the domain’s reality.

You might wonder which of the two domains is most important to get right. The answer is unquestionably the *problem domain*. Think about it: if Spotify decided to change their underlying storage mechanism, and thus needed to retire their `DatabaseConnection` class, that’s not a big deal to their user base. If the new program version is implemented well and doesn’t introduce a lot of lagginess or bugs, the user will be unaware that it was even changed. But change something in the *problem* domain, and whoo Nellie, the whole system experiences a change. Imagine if Spotify got rid of their `Song` or `Playlist` classes. The entire application would have to perform differently, with serious consequences for the user.

<a id="turning-crc-cards-into-uml" name="turning-crc-cards-into-uml"></a>

## 16.2 Turning CRC cards into UML

When we last left our heroes in chapter [15](#design1), they had succeeded in turning an English language description into a set of CRC cards. That’s a ton of progress. All they need to do now is complete the trick: turn those CRC cards into a UML class diagram, and then into Java code. And that’s just what we’ll do in the rest of this chapter.

<a id="the-bike-store-example-continued" name="the-bike-store-example-continued"></a>

### 16.2.1 The bike store example, continued

Reacquaint yourself with the CRC cards on pp. –. These reflect some of the candidate classes from our bike store example.

You’ve probably already figured out that when turning a CRC card into a class, the “Knows:” section typically gets turned into instance variables, and the “Can:” section becomes methods. It isn’t always a straightforward one-to-one mapping, but it’s often pretty close.

Let’s start with `Shipment` on p. . The four items on its “knows” items all call out for instance variables:

<div class="samepage">

<div class="compactitem">

“which vendor is delivering it”: type `Supplier`

“which purchase order it is fulfilling”: type\
`ArrayList<PurchaseOrder>`

“the expected arrival date”: type `Date`[^54]

“the items in each shipment”: type `ArrayList<Item>`

</div>

</div>

In terms of a UML diagram, we would depict the third of these as an entry in the middle class box (see Figure [16.1](#fig-bikeClassDiag)), and the other three as associations to other classes. Also, the “can” list mentions that we can update the “status” of a `Shipment`, which will probably entail a `String status` inst var as well.

As for its methods, we have getters and setters for status and supplier, and also the ability to `.cancel()` and `.receive()` the shipment. At this point we’re sort of guessing as to argument types and return values for each method; it seems to me that both `.cancel()` and `.receive()` can simply be argument-less and return `void`. (We’ll amend this assumption later if it turns out to be incorrect.) The finished class is in the upper-left corner of Figure [16.1](#fig-bikeClassDiag).

<figure id="fig-bikeClassDiag">
  <a id="fig-bikeClassDiag" name="fig-bikeClassDiag"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/bikeClassDiag.png" alt="A first crack at converting CRC cards from Chapter 15’s bicycle example into UML." /></p>
  <figcaption><strong>Figure 16.1: </strong>A first crack at converting CRC cards from Chapter <a
href="#design1">15</a>’s bicycle example into UML.</figcaption>
</figure>
<p>&nbsp;</p>

We didn’t actually write full CRC cards for all the classes in this design, but that’s okay: to complete `Shipment`, we can just sketch in temporary placeholders for classes like `PurchaseOrder` and `Supplier`.

The `Accessory` card from p.  has a number of “knows” entries, though when we consider where to put them, we realize that many of them will go in the abstract `Item` class. Only an `ArrayList` of `Bicycle` objects seems appropriate as an inst var for the `Accessory` subclass specifically, and that is what the diagram shows. Since p.  tells us that an `Accessory` “knows its compatible bicycle models,” it seems appropriate for the class to support a method like `.compatibleWith()` that returns a `boolean` indicating whether the accessory in question is compatible with a particular bike.

Finally, our `Inventory` CRC card (also on p. ) tells us that in addition to the standard Singleton stuff, we need to be able to `.add()` and `.remove()` quantities of items from the `Inventory`, as well as get a current count of how many units of an `Item` we have in stock. One way to implement this would be through a `Hashtable` that maps each `Item` to an in-stock quantity, and that is what Figure [16.1](#fig-bikeClassDiag) shows.

I think you’ll agree this is a pretty straightforward, though not completely mechanical, process. CRC cards have already identified the lion’s share of the program’s important static structure, and go a long way towards giving us a UML class diagram from which we can write code.

<a id="the-uno-game-example-continued" name="the-uno-game-example-continued"></a>

[^54]: The `java.util` package has a `Date` class that represents all the necessary aspects of a day in time on planet Earth. This is a better choice than a `String` or a handful of `int`s to do it ourselves.

### 16.2.2 The Uno!<sup>®</sup> game example, continued

Now let’s work on the Uno!<sup>®</sup> example from the CRC cards on pp. –. We’ll break this up into two UML diagrams, one for the principal classes (Figure [16.2](#fig-unoClassDiag)), and the other for the `Card` inheritance hierarchy (Figure [16.4](#fig-unoCardHier)).

The CRC cards didn’t explicitly say that `Simulation` would be our `main()` class, but it’s as good a choice as any, so that’s what’s reflected in the diagram (bottom-left). All the “knows” have been given inst vars. The `Simulation` will instantiate lots of `Game` objects: one for each of the 50,000 games in the match, to be precise. Each `Game`’s `.play()` method will simulate a single game to completion, and return an array of the scores to add to each player’s cumulative total (held in the `Simulation` class). Btw, we could have made `Simulation` a Singleton, and given it non-static inst vars. Your call.

<a id="the-double-dispatch-technique" name="the-double-dispatch-technique"></a>

#### The “double dispatch” technique

The `Game` CRC card (middle of p.) tells us that it must maintain the current player and the direction of play at all times. These two bits of information are represented as inst vars in the second compartment of the class. `Game` also has methods on it to `.advanceToNextPlayer()` and to `.reverseDirection()`. These can be called by any other part of the program in order to modify the game’s state. Our plan is for different `Card` subclasses to invoke these methods to carry out their special effects: see the `.performCardEffect()` method on the abstract `Card` class in the upper-left corner.

This technique is referred to as **double dispatch**, and it can be disorienting at first. In double dispatch, you call a method on object A, passing it another object B as an argument. Object A’s method then, in addition to whatever else it might need to do, will call method(s) on B.

<figure id="fig-unoClassDiag">
  <a id="fig-unoClassDiag" name="fig-unoClassDiag"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/UnoClassDiagram.png" alt="A first cut at converting CRC cards from Chapter 15’s Uno example into UML." width="800" /></p>
  <figcaption><strong>Figure 16.2: </strong>A first cut at converting CRC cards from Chapter <a
href="#design1">15</a>’s Uno example into UML.</figcaption>
</figure>
<p>&nbsp;</p>

Figure [16.3](#fig-doubleDispatchUno) shows this in action for the Uno game. In this scenario, the `Game` object determines that the next player is \#3, and therefore instructs the third `Hand` to `.play()` a card. **Note that `g` passes `h3` the argument “`this`” in the call to `.play()`.** That’s how double dispatch works: `h3`’s `.play()` method now has possession of the `Game` object `g`, which it can call methods on and/or pass around further. In this case it does both: first, `h3` turns around and calls `.getUpCard()` on `g`, to find out what the up card is. Then, when it passes that `up` card along to `p3`’s `.play()` method, and learns that the `Player` algorithm chooses to play card \#7 from her hand (a blue reverse), it calls `.performCardEffect()` on that `ReverseCard`. The `Card` object `c` now also has possession of the `Game` object, and can tell it to do the two things required: reverse the direction of play, and then advance to the next player’s turn. Other types of cards would do different things instead, as described in the next section.

<figure id="fig-doubleDispatchUno">
  <a id="fig-doubleDispatchUno" name="fig-doubleDispatchUno"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/doubleDispatchUno.png" alt="An illustration of the double dispatch technique." width="800" /></p>
  <figcaption><strong>Figure 16.3: </strong>An illustration of the double dispatch technique.</figcaption>
</figure>
<p>&nbsp;</p>

Back to Figure [16.2](#fig-unoClassDiag). We see that the `Deck` class – whose CRC card was given on p.  – contains `two` collections of `Card` objects, one to hold a sequence of face-down cards and one for the face-up cards. The rest of this class is self-explanatory.

`Hand` objects each hold on to a list of `Card`s, of course, as well as the corresponding player’s name for good measure (which wasn’t on the CRC card). It also maintains an inst var to a “`Player`”: this is the creation by each of Stephen’s students that implements the `Player` interface and thus provides an algorithm for choosing cards and colors. Two example players have been shown: one that plays wild cards as soon as it can, and another that holds them until forced to. (Surprisingly, to me anyway, the former outperformed the latter in most simulated games.)

<a id="the-card-class-hierarchy" name="the-card-class-hierarchy"></a>

#### The `Card` class hierarchy

Finally, let’s figure out the `Card` class and its subclasses. It’s a bit tricky. One might think that a `Card` having a “`number`” is a no-brainer...except that not all cards *have* numbers (like Skips or Draw 2’s.) Very well, then, at least all `Card`s have a *color*, you say...except that wild cards don’t have that either.

<figure id="fig-unoCardHier">
  <a id="fig-unoCardHier" name="fig-unoCardHier"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/UnoClassHierarchy.png" alt="The Card class hierarchy from Chapter 15’s Uno game example." width="800" /></p>
  <figcaption><strong>Figure 16.4: </strong>The <code>Card</code> class hierarchy from Chapter <a
href="#design1">15</a>’s Uno game example.</figcaption>
</figure>
<p>&nbsp;</p>

The trick is to recognize when there are commonalities between card types, and to infer the presence of appropriate *abstract* classes. Figure [16.4](#fig-unoCardHier) gives the idea. All of the associations here are top-down inheritance (“is-a”). In addition to all the concrete `Card` types you’d expect – `DrawTwoCard`, `ReverseCard`, `WildCard`, *etc.* – we have created abstract `ColoredCard` and `ActionCard` classes.

But isn’t this overkill, you might ask? It is not, for the following reason: each piece of information is now in only one place. For example, all numbered cards *and* “action cards” have a color, but wilds (of either variety) do not. Therefore, it makes sense to define the `color` inst var in the superclass of all the `Card` types that have colors. It shouldn’t be in the `Card` class itself – that’s too general, since not all `Cards` have colors. And it shouldn’t be in the `NumberedCard` class – that’s too specific, since more than just numbered cards have colors. By similar logic, only the `NumberedCard` class should have an `int` inst var.

Furthermore, since all “action cards” have the same forfeit cost (20 points) it is appropriate to define a (non-abstract) `.forfeitCost()` method in the (abstract) `ActionCard` class. That way, `SkipCard`, `ReverseCard`, and `DrawTwoCard` don’t need to override it.

Note that `WildCard` is a concrete class, even though it has a subclass. This is perfectly okay (in Java), and necessary since there are indeed ordinary wild cards in the deck. Both types of wilds have the same forfeit cost (50 points) and both require the player to call a color, but the Draw 4 variety obviously has a different effect on the game, and therefore provides its own `.performCardEffect()` method that overrides that of the `WildCard` superclass (and the `Card` superclass).

<a id="evaluating-a-design" name="evaluating-a-design"></a>

## 16.3 Evaluating a design

I end this chapter by giving a few simple guidelines for sanity-checking your design once you’ve gotten this far. Again, there is no one “right way” to design a program, but there are plenty of wrong ways, and some of them are easy to spot.

Here’s my super short “must-do” checklist:

<div class="compactenum">

Each class represents a **crisp** and **coherent** entity.

Each class does **one thing** well.

Responsibilities are **distributed** over the entire design.

There is evidence of **encapsulation**.

</div>

The first item on the list is somewhat intangible, but oh-so-important. It basically means that the meaning and purpose of each class should be natural and easy to describe. If you find yourself struggling to articulate what specific type of entity one of your classes actually represents, rethink it.

The second item involves a very common pitfall for beginning designers: having *too few classes, each of which does too much.*[^55] There’s a funny name for a class that does too much: it’s called a “**god class**” (no joke.) Very often, I see students creating designs that on the surface seem to have several collaborating classes, but which in actuality have all the real functionality in one god class while the others serve merely as data containers.

Strive instead to have each class do only one self-contained job, and to do it well. Remember: the larger your classes are, and the more tasks each one encompasses, the less encapsulated your program is bound to be.

Related to this is the third item, which is that when your program is in operation, most of its important responsibilities should be *shared* between the different classes. This is exposed clearly on sequence diagrams: if you find that most of your arrows are emanating from a single vertical line, that’s a bad sign. If you look at the Uno design, you’ll see that any significant operation – like a player actually taking her turn – involves many classes operating in tandem: `Game`, `Deck`, `Hand`, a `Player` implementation, and some subclass of `Card`. This is A Good Thing.

Finally, for each class, you want to scrutinize its list of inst vars (both those in the second compartment and those implied by associations) and its methods and make sure they all “fit together” well. They should all make sense for that type, and the data and behavior should go hand in hand. Each class’s design decisions should be cleanly insulated from others. Ideally, when you look at your design, you should see a picture like the right-hand side of Figure [2.2](#fig-dependencies) (p. ), not the left.

<a id="use-cases" name="use-cases"></a>

[^55]: I have a theory that this is normally due to simple laziness in creating new files, but I’ve never seen that proven.

