# 6 UML class diagrams

We spent last chapter discussing the **dynamic** view of a program: what happens to memory, step by step, as it unfolds. In this chapter, we’ll switch to a **static** view: long-term, what are the program’s classes, methods, and relationships between them?[^27]

If there’s a type of UML diagram that deserves the name “blueprint,” it’s the **class diagram**. Class diagrams depict a high-level, stable perspective of a software system. When you want to figure out how a large OO program works, or when you’re tasked with implementing a system that someone else has designed, the first thing you look at are its class diagram(s).

UML class diagrams contain a number of elements, each of which has a very specific meaning. We’ll cover each in turn.

<a id="classes" name="classes"></a>

[^27]: The words “dynamic” and “static” are ubiquitous in computer science, and mean a zillion different unrelated things. For example, we’ve already seen the Java “`static`” keyword, and how it indicates class-level rather than an object-level ownership. We’ve also hinted at the stack having “statically-allocated memory” and the heap being “dynamically-allocated.” These terms are ***unrelated*** to our use of the words in this chapter. At present, by “dynamic” we mean “the contents of memory changing as the program runs”; and by “static” we mean “the consistent, permanent characteristics of a program, quite apart from how it might be behaving at any moment, which include its classes, methods, and associations.”

## 6.1 Classes

Unlike memory diagrams, which depict objects, class diagrams contain classes (duh). We’ve already seen what a single class looks like in section [3.2](#sec-UMLclasses) (*e.g.*, the left side of Figure [3.1](#fig-classObject).) Most class diagrams contain many such classes. Recall that each class has three compartments, containing the class’s name, its inst vars, and its methods, in that order.

By the way, one flexible (yet slightly annoying IMO) aspect of UML is that it allows **varying levels of detail**. In other words, on a particular diagram, you may or may not want to show all the instance variables and methods, because it may or may not be relevant to the purpose of that particular diagram. Similarly, you may or may not want to show all the aspects of each inst var or method; perhaps it’s too early in the design process to completely specify all the parameters and return types, for example. To illustrate, all three pictures in Figure [6.1](#fig-graceful) are legit ways of representing the `Car` class. We can include as much or as little detail as we please.

<figure id="fig-graceful">
  <a id="fig-graceful" name="fig-graceful"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/graceful.svg" alt="Three equally valid ways to draw the Car class on a class diagram, depending on how much detail it makes sense to include." width="800" /></p>
  <figcaption><strong>Figure 6.1: </strong>Three equally valid ways to draw the <code>Car</code> class on a class
diagram, depending on how much detail it makes sense to include.</figcaption>
</figure>
<p>&nbsp;</p>

The reason I find this annoying, by the way, is that it’s ambiguous. If you see no inst vars in the second box, does that mean (a) that class *has* no inst vars, or (b) the designer didn’t think it was relevant to include them on this particular diagram? No way to really know.

<a id="associations" name="associations"></a>

## 6.2 Associations

Perhaps the most important bits of information on a class diagram are the **association**s between classes. An association means that two classes collaborate together in some way to achieve some larger purpose. It is indicated on a class diagram by a line connecting the two classes. Different types of lines represent different kinds of relationships between the classes. It’s important not to mix them up, because if you do, you’re dictating something incorrect to the programming team about how the classes are intended to work.

<figure id="fig-assocArrows">
  <a id="fig-assocArrows" name="fig-assocArrows"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/assocArrows.svg" alt="Diagrammatic elements for different association types." width="560" /></p>
  <figcaption><strong>Figure 6.2: </strong>Diagrammatic elements for different association types.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="dependency-associations" name="dependency-associations"></a>

### 6.2.1 Dependency associations

Figure [6.2](#fig-assocArrows) shows some of the UML association arrows and their meaning. (There are others we’ll get to in future chapters.) The dashed line with a crow’s foot arrowhead is called a **dependency**, and is the “weakest” of the association types. When I say weak, I mean that the relationship between the two classes isn’t as important, nor as permanent, as with the other association types we’ll discuss later.

A dependency between classes `A` and `B` can be thought of in a couple of ways:

<div class="compactitem">

One or more methods of the `A` class will *call methods on* a `B` object.

The `A` class *is dependent on the interface of* the `B` class.

</div>

The word **interface** – like stack, heap, dynamic, static, and many other computer science words – has multiple meanings. We’ve seen one usage already, in Figure [2.4](#fig-mostImportant) (p. ). We’ll talk about the Java `interface` keyword later in the book. For now, when I say interface I mean *those aspects of a class that a user of that type of object can see.* This boils down to: the methods you can call on it, together with their argument lists and return types. Specifically, the interface does *not* include the method implementations (the bodies of the methods), nor the instance variables.

If you think about it, you’ll realize why the above two bullet points are actually equivalent. Suppose some class `A` method has this line of code in it: “`String s = B.scissorKick(15)`”. Then clearly the code in the `A.java` file is *dependent* on the fact that class `B` has a `.scissorKick()` method, and that it takes an integer, and returns a `String`. If any of that ever changed in the `B.java` file, then class `A` would be impacted.

<figure id="fig-dependencyExamples">
  <a id="fig-dependencyExamples" name="fig-dependencyExamples"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/dependencyAssoc.svg" alt="Examples of dependency associations." width="720" /></p>
  <figcaption><strong>Figure 6.3: </strong>Examples of dependency associations.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="stereotype" name="stereotype"></a> The strange-looking words adjacent to the dependency arrows in Figure [6.2](#fig-assocArrows) go by the even stranger-sounding term **stereotypes**. A stereotype in UML is an extra bit of information that enhances part of a diagram (an association arrow, as here, or sometimes a class, method, or other element) by making its meaning more precise. Stereotypes are usually displayed enclosed by double-wakkas (“$`\ll`$...$`\gg`$”).

In the case of dependency associations, the stereotype “$`\ll`$uses$`\gg`$” means pretty much what a dependency always means: that the designer intends class `A` to “use” (*i.e.*, get its hands on, and call method(s) on) object(s) of class `B`. The “$`\ll`$instantiates$`\gg`$” stereotype goes a bit further, and implies that some method of `A` will *instantiate* `B` objects in addition to merely calling methods on them.

The examples in Figure [6.3](#fig-dependencyExamples) are from a Dungeons & Dragons type combat simulator. A `Battle` object represents a fight between adventurers and monsters. While simulating this fight, a `Battle` will make use of one or more `Die` (singular of “dice”) objects to roll random numbers that determine the outcome. This is a “$`\ll`$uses$`\gg`$” association, since `Battle`’s code now depends on `Die`’s interface not changing.

Elsewhere in the program, wizards sometimes cast ranged spells, like fireballs or lightning bolts, to damage distant enemies. So in the simulator, a `Wizard` object might instantiate a `RangedSpell` object to carry out this attack. Since somewhere in the `Wizard` class’s code there will be a “`new RangedSpell()`” line, we say that `Wizard` $`\ll`$instantiates$`\gg`$ `RangedSpell`.

<a id="dependencies-in-code" name="dependencies-in-code"></a>

#### Dependencies in code

Now what would we expect to see in the code that would reflect this kind of association? In the “$`\ll`$uses$`\gg`$” case, we expect to see one or more methods of the `A` class (`Battle`, in our example) making method calls on `B` (`Die`) objects. Perhaps something like this:

```
class Battle {
    ...
    void resolveAttack(Adventurer a, Monster m, Die d) {
        ...
        if (d.roll() < a.currentWeapon().attackStat()) {
            ...
        }
    }
    ...
}
```

The design diagram doesn’t specify exactly which `Die` method(s) will be called where, just that method calls are expected. This communicates something important to the programmer.

For “$`\ll`$instantiates$`\gg`$”, we’d expect to see the phrase “`new B()`” (“`new RangedSpell()`,” in our example) somewhere in some method of the `A` class (`Wizard`, in our example):

```
class Wizard {
    ...
    void takeAction(ArrayList<Monster> enemies) {
        ...
        if (enemies.size() > 3) {
            RangedSpell fireball = new RangedSpell("Fireball", 60, 12);
            fireball.cast();
            ...
        }
    }
    ...
}
```

<a id="has-a-associations" name="has-a-associations"></a>

### 6.2.2 “Has-a” associations

The next strongest type of association has a bizarre name: it’s called “**has-a**.” We denote it with a solid arrow between classes, with a crow’s foot on one side or both.

When class `A` has-a class `B`, that is nearly always a signal to the programmer that `A` should have an *instance variable* of type `B`.[^28] In other words, not only does an `A` object call methods on a `B` (as in the dependency association), but an `A` object actually holds on to one (or more) `B` objects for the long-haul.

Now in some cases, the “has-a” verbiage makes perfect sense. If our Domino’s Pizza delivery manager application had a `Pizza` class and a `Topping` class, it would be no-brainer to say that every `Pizza` has-a `Topping`. It conjures up in our minds a picture of containment, or ownership. Perfect. However, we also use this type of association in cases where containment doesn’t make sense at all.

For example, in the same application it would be quite sensible to say that “every `Pizza` has-a `DeliveryCar`.” But obviously the delivery car isn’t “inside” the pizza in the same physical way that the toppings are inside it. So what does it mean then?

<figure id="fig-wrongRightHasA">
  <a id="fig-wrongRightHasA" name="fig-wrongRightHasA"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/wrongRightHasA.svg" alt="The wrong, and right, way to visualize a “has-a” association in Java." width="800" /></p>
  <figcaption><strong>Figure 6.4: </strong>The wrong, and right, way to visualize a “has-a” association in Java.</figcaption>
</figure>
<p>&nbsp;</p>

The key is making sure you have the right mental model. Figure [6.4](#fig-wrongRightHasA) shows both the wrong, and the right, way to envision a has-a relationship (at least, in Java). In memory, there is *no* “containment” as in the left-hand (wrong) image. The `Topping` object isn’t enclosed inside the `Pizza`, or even exclusively owned by it. It’s simply pointed to by one of the `Pizza` object’s inst vars. The right-hand side of the figure is the correct one – and I daresay it’s not problematic at all to think of a `Pizza` “having” a `DeliveryCar` in this way. All it really means is that a `Pizza` object “knows about” a `DeliveryCar`, which is the particular car that’s delivering it.

Another reason that the correct mental model of “has-a” is important is that it is possible, and even common, for the association to go *both ways*. We use the term **navigability** for the question “which direction does the arrow go – from `A` to `B`, from `B` to `A`, or both?” When it goes both ways, we call it a **bidirectional** association.

<figure id="fig-bidirectional">
  <a id="fig-bidirectional" name="fig-bidirectional"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/bidirectional.svg" alt="A bidirectional “has-a,” depicted on a class diagram (left) and a memory diagram." width="800" /></p>
  <figcaption><strong>Figure 6.5: </strong>A bidirectional “has-a,” depicted on a class diagram (left) and a memory
diagram.</figcaption>
</figure>
<p>&nbsp;</p>

An example is the left-hand side of Figure [6.5](#fig-bidirectional). Here, our `Driver` class and our `DeliveryCar` class each know about the other, and in fact each hold on to an instance variable of the other type. If we viewed this `A`-having-an-instance-variable-of-type-`B` thing as the `A` object *enclosing* the `B`, we’d blow a fuse. `A` would contain `B`, which would contain `A`, which would contain `B`, which... That way madness lies. But notice that nothing paradoxical happens at all in the corresponding memory diagram on the right-hand side of the figure. Each object points to the other, so that a `Driver` object knows which `DeliveryCar` he/she is driving, and a `DeliveryCar` also knows which `Driver` is driving it. No biggie.

<figure id="fig-wrongHasA">
  <a id="fig-wrongHasA" name="fig-wrongHasA"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/wrongHasA.svg" alt="One incorrect way to model an instance variable. The “has-a” arrow already indicates that every Pizza has-a Topping: the extraneous topping entry in the Pizza class’s second box is redundant and incorrect." width="800" /></p>
  <figcaption><strong>Figure 6.6: </strong>One incorrect way to model an instance variable. The “has-a” arrow
<em>already</em> indicates that every <code>Pizza</code> has-a
<code>Topping</code>: the extraneous <code>topping</code> entry in the
<code>Pizza</code> class’s second box is redundant and incorrect.</figcaption>
</figure>
<p>&nbsp;</p>

Note, by the way, that the has-a arrow implies the existence of the inst var *all by itself*. The class diagram should *not* contain a duplicate copy of the inst var in its second compartment. That would be redundant, and is considered an error (see Figure [6.6](#fig-wrongHasA)).

<a id="has-a-associations-in-code" name="has-a-associations-in-code"></a>

[^28]: Or perhaps a **collection** of `B` objects rather than a single `B` object, as we’ll see later in the chapter.

#### “Has-a” associations in code

Obviously instance variables are how “has-a” associations are manifested in a Java program. For `Pizza` and `Topping`, we’d see:

```
class Pizza {
    ...
    Topping topping;
    ...
}
```

and for our bidirectional `Driver`/`DeliveryCar`, we’d see both

```
class Driver {
    ...
    DeliveryCar car;
    ...
}
```

and

```
class DeliveryCar {
    ...
    Driver currentDriver;
    ...
}
```

These examples both assume that a `Pizza` has only *one* `Topping`, *etc.* If this isn’t so, we’d use some kind of container class instead:

```
class Pizza {
    ...
    ArrayList toppings;
    ...
}
```

More on that later.

<a id="aggregation-associations" name="aggregation-associations"></a>

### 6.2.3 Aggregation associations

Continuing on towards the “stronger” end of the association continuum, an **aggregation** implies exclusive ownership of the object(s) in question. In other words, if `A` aggregates `B`, not only does it mean that `A` has an instance variable of type `B`, but that *no other `A` object also has that `B`.*

This is frequently misinterpreted, so let me expand on that. The “exclusivity” thing is a statement about *objects*, not classes. If `A` aggregates `B`, that does *not* mean that no other class can have an instance variable of type `B`. Rather, it means that if a particular `B` object is pointed to by an `A` object, no *other* `A` object also points to that `B`.

<figure id="fig-aggregationAssoc">
  <a id="fig-aggregationAssoc" name="fig-aggregationAssoc"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/aggregationAssoc.svg" alt="Examples of aggregation associations." width="800" /></p>
  <figcaption><strong>Figure 6.7: </strong>Examples of aggregation associations.</figcaption>
</figure>
<p>&nbsp;</p>

Examples appear in Figure [6.7](#fig-aggregationAssoc). Note carefully: the diamond appears *on the “aggregator” side* of the arrow; *i.e.*, adjacent to the class that will have the instance variable. (I remember getting this backwards at first.)

In the first example, for a Banner-like college enrollment management system, each `Professor` will teach some number of `Section`s in a given semester. If Professor Jones is assigned to teach section 03 of BIOL 121, then no *other* professor is also assigned to that section. That’s what the white diamond communicates.

In the second example, from a Facebook-like social networking site, users can arrange their `Photo`s into `Album`s. As indicated on this diagram, a given `Photo` is *not* intended to simultaneously belong to more than one `Album`. (If we wanted to relax that constraint, and permit photos to belong to multiple albums at once, we would get rid of our white diamond and use a plain-old “has-a” arrow instead.)

<a id="aggregations-in-code" name="aggregations-in-code"></a>

#### Aggregations in code

Aggregation is intended to imply some sort of collection or ownership relationship between the two classes. However, in terms of the Java code that you initially write, *there is no immediate difference between an aggregation and a regular “has-a.”* In both cases, you’ll make an inst var of the appropriate type in the appropriate place. The code difference between aggregation and has-a won’t come out until later, when the class methods are being implemented. That white diamond is more of a long-term signal to the programmer about how two classes are generally intended to operate together, rather than being a cue to write the first bit of code differently than you otherwise would.

<a id="composition-associations" name="composition-associations"></a>

### 6.2.4 Composition associations

The last association type we’ll cover, and the most tightly-binding between classes, is called **composition**. It’s a lot like aggregation (even the diamond syntax is the same, except it’s black) but with one difference. With composition, not only does an `A` object have exclusive ownership over its `B` object(s), but there’s a **lifespan dependency** as well: if the `A` ever disappears, its constituent `B`(s) should also cease to exist.

<figure id="fig-compositionAssoc">
  <a id="fig-compositionAssoc" name="fig-compositionAssoc"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/compositionAssoc.svg" alt="Examples of composition associations." width="800" /></p>
  <figcaption><strong>Figure 6.8: </strong>Examples of composition associations.</figcaption>
</figure>
<p>&nbsp;</p>

Consider the examples in Figure [6.8](#fig-compositionAssoc). In this social networking site, every `User` has a `Profile`. That `User` is the *only* one with that particular profile (hence this is at least aggregation) and what’s more, *the `Profile` has no meaningful existence without its `User`.* If the user ever deletes their account, it wouldn’t make sense to have a disembodied `Profile` object lying around, so it should automatically disappear as well. This lifespan connection is really the only difference between the white diamond and the black.

On the right-hand side is an example from some kind of email reader application (like Outlook, gmail, or Thunderbird). A user can compose an `Email` with some text and a list of recipients, and then add `Attachment`s to it to send images, documents, code, *etc.* But what if the user decides to abandon the message before sending it? The `Email` object should go away, but its `Attachment`s should too. Hence this is another example of composition.

<a id="compositions-in-code" name="compositions-in-code"></a>

#### Compositions in code

Just as with aggregations, there’s no simple Java keyword that magically maps to the idea of “composition.” Instead, the presence of the black diamond suggests to the programmer the intended function of the classes involved, and she will write the code with this in mind.

<a id="association-annotations" name="association-annotations"></a>

### 6.2.5 Association annotations

As if all this weren’t enough, there are also a couple more syntactic things to learn about UML associations. An **annotation** is another mark on part of a diagram that gives more detail about how it is to be understood or implemented. We’ve already seen two examples of this: the stereotypes we included next to dependency lines are a type of annotation, as are the arrowheads to indicate navigability. We’ll learn two more in this section.

<a id="multiplicity" name="multiplicity"></a>

#### Multiplicity

The **multiplicity** of an association indicates *how many* objects are involved in each concrete relationship. It’s important to realize that even though multiplicity is shown on a class diagram, it’s really a statement about *objects*.

Let’s start with the left-most example in Figure [6.9](#fig-multiplicity). There we have two classes from a DMV software system, connected with a “has-a” association between `Driver` and `License`, navigable both ways. Note the numeral “**1**” annotation both sides of the arrow. This indicates that *every `Driver` “goes with” just one `License` object*, and *every `License` also goes with just one `Driver`.* This is called a **one-to-one association**, sensibly enough.

<figure id="fig-multiplicity">
  <a id="fig-multiplicity" name="fig-multiplicity"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/multiplicity.svg" alt="Association annotations indicating multiplicity." width="800" /></p>
  <figcaption><strong>Figure 6.9: </strong>Association annotations indicating multiplicity.</figcaption>
</figure>
<p>&nbsp;</p>

In the center example, on the other hand, we have a “$`\star`$” on the side of the arrow that connects to `Weapon`. In UML, the symbol “$`\star`$” means **zero or more**. So here’s how we interpret this **one-to-many association**: every `Adventurer` has zero or more weapons, while every `Weapon` is possessed by just one `Adventurer`. Note that since the direction is only navigable in one direction, this indicates that although an `Adventurer` is aware of which `Weapon`s she owns, the `Weapon` objects are *not* aware of which `Adventurer` owns them. This knowledge (or lack thereof) is perfectly okay, and does not invalidate the meaning of the **1** or the $`\star`$ in the slightest.

Finally, on the right side, we have a **many-to-many association** between `Tran­script` and `Course`. This says that every `Transcript` object is associated with potentially multiple `Course` objects, while each `Course` object appears on more than one `Transcript`. In terms of navigability, `Transcript`s maintain a record of which `Course`s they contain, but `Course` objects don’t know which `Transcript`s they appear on (if any).

You’ll occasionally see more elaborate multiplicity notations on class diagrams. The notation “**0..$`\star`$**” means “zero or more”...which is of course exactly what plain old “$`\star`$” means. The only reason for a designer to write “**0..$`\star`$**” is for emphasis: she is stressing to the coding team that an object of the first type may well have *zero* objects of the second type at any given time; this is a real possibility. In contrast, if she writes “**1..$`\star`$**” that means “one or more,” which signals the coder “by the way, every object of the first type should *always* be assigned to at least one object of the second type; you should keep that in mind as you code.” Even more rarely, you’ll see multiplicities like “**5**” (“each object of type A is associated with exactly five objects of type B”), or “**3..8**” (“each object of type A is associated with anywhere from three to eight objects of type B”), *etc.* These are uncommon, especially since as we’ll see in the next section, there really isn’t any way to code those constraints explicitly in a language like Java.

<a id="multiplicity-in-code" name="multiplicity-in-code"></a>

#### Multiplicity in code

So what does all this look like in code? Well, first remember that inst vars are only used in the direction(s) along which the association is navigable. For Figure [6.9](#fig-multiplicity), this means that only `Driver`, `License`, `Adventurer`, and `Transcript` will have inst vars related to these associations; `Weapon` and `Course` will not. Furthermore, if the multiplicity is a **1**, the inst var will be of the type the arrow is pointing to; if it’s a $`\star`$, it will be *some collection* of that type. Which sort of collection is used – an array, an `ArrayList`, a `Hashtable`[^29], a `Set`, *etc.* – is normally up to the programmer, and is decided based on the run-time performance features of that collection type.

So here’s some code we might reasonably expect to see from our three examples:

```
class Driver {               class Adventurer {
    String name;                 String name;
    License license;             int hitPoints;
    ...                          ArrayList<Weapon> weapons;
}                                ...
                             }
class License {
    String number;           class Transcript {
    Driver owner;                Course[] courses;
    ...                          ...
}                            }
```

Here the programmer of the `Adventurer` class has chosen to use an `ArrayList` to hold each adventurer’s weapons, while the `Transcript` author decided on a simple array. In terms of being faithful to the design, neither choice is right or wrong.

<a id="roles" name="roles"></a>

[^29]: See section [8.5](#sec-hashtable) (p. ) if you’re unfamiliar with the `Hashtable` data type.

#### Roles

Our last type of association annotation has to do with **roles**. Sometimes, a design will be specific not only about the *existence* of the association between two classes, and about which-knows-about-which, and about how-many-are-involved, but also the intended *meaning* of the relationship. In other words, it may specify what role each of the object types is expected to play with respect to the other. This may sound a bit abstract, but some examples will make it clearer.

<figure id="fig-roles">
  <a id="fig-roles" name="fig-roles"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/roles.svg" alt="Association annotations indicating roles." width="800" /></p>
  <figcaption><strong>Figure 6.10: </strong>Association annotations indicating roles.</figcaption>
</figure>
<p>&nbsp;</p>

The upper-left example in Figure [6.10](#fig-roles) shows a piece of a Marvel comic book database application. We have `Hero` and `Villain` classes, and a one-to-one association between them...but what does the association *mean*? If `Hero X` “goes with” `Villain Y`, does that mean that `X` has recently beaten up `Y`? That `X` admires `Y`? That `X` secretly *is* `Y`, unbeknownst to the public?

The word “archnemesis” next to the `Villain`-side of the arrow spells it out. It’s called a **role name**. It tells us that in this relationship, the role that the `Villain` plays with respect to the `Hero` is that the former is the archenemy of the latter.

Moving to the right side of the diagram, we have an interesting situation involving only one class: `TwitterUser`[^30]. This class apparently has an association to itself! This turns out not to be as weird as it might seem. In fact, if you think about a social network like Twitter (or “X”), the most meaningful relationships *are* between objects of the same class. And that’s the key to de-weirding it in your mind: remember that an association is a statement about *objects*, not classes. We’re not saying “`TwitterUser` has a relationship with itself” but rather “each `TwitterUser` is related to zero or more other `TwitterUser`s.”

And what do those relations mean, you ask? The role name tells us: one of the users “follows” the other in the X sense. In this diagram, we have role names on both sides of the arrow, although that’s probably not strictly necessary. What is interesting here is the navigability of the association: according to the design, a `TwitterUser` object is aware of what other `TwitterUser`s follow him/her, but not which `TwitterUser`s he/she follows. If the design team decided they needed to track that separately, they’d need another arrowhead on the top side of the line.

Finally, the bottom example illustrates two *different* associations between the same two classes. This can happen as well. In this case, there are two distinct roles that `Professor`s play with respect to `Student`s: as their instructors (each student has several) and as their advisor (each student has one). The role names are imperative here, since otherwise the programming team would be lost as to why there are two relationships and what each one is supposed to mean.

<a id="roles-in-code" name="roles-in-code"></a>

[^30]: Twitter is the former name of the social networking site that Elon Musk renamed “X.”

#### Roles in code

Often, the role name on the diagram is simply used as the instance variable name in the code. For instance, I’d expect to see something like this:

```
class Student {
    String major;    
    Professor advisor;
    ArrayList<Professor> instructors;
}
```

since those names were handed to us on a silver platter in the design diagram.

<a id="visibility" name="visibility"></a>

## 6.3 Visibility

The other parts of UML class diagrams that we’ll annotate with extra information will indicate the level of **visibility** that the designer intends the various inst vars, methods, and even classes to possess. Visibility has to do with promoting **encapsulation**, the most important of all OO principles as we learned in Chapter [2](#ch-encapsulation).

This is one area where our UML diagrams, ostensibly programming-language-neutral, will betray a very Java-ish flavor. That’s because in Java, there are four specific visibility levels for methods and inst vars (two for classes), each with a precise meaning, and we’ll have UML syntax to indicate each. The complete list can be found in the tables in Figures [6.11](#fig-visibilityLevels) and [6.12](#fig-visibilityLevelsClasses). In both tables, the visibility levels are listed in order from most restrictive to least restrictive.

<a id="sec-packages" name="sec-packages"></a>

### 6.3.1 Java packages

Now’s as good a time as any to mention the notion of Java “packages.” This was a language innovation intended to provide an organizational mechanism: related classes can be grouped together into a construct called a **package**. This really isn’t much more than being able to store `.java` files in different directories to keep them organized, except for one thing: the language itself is aware of which Java classes are members of which packages, and can enforce visibility based on that notion, as we’ll see below. For now, here’s the basics about packages:

<div class="compactenum">

Package names can be a single word (like “`combat`”) or a dot-separated sequence of words (like “”).

The dot-separated-sequence variety is kinda sorta meant to convey a hierarchy, from general to specific. In the previous example – from the *Halo* videogame created by Gearbox Software – “`combat`” is a subset of “`simulator`,” which is part of the “`halo`” program designed at “`gearbox.com`”. (Since “`com`” is more general than “`gearbox`” – just like “`edu`” is more general than “`umw`” – many package names begin with a domain name written in reverse order like this.)

However, even though it looks like a hierarchy, *Java has no notion of subpackages.* In other words, although the “” package looks like it would be a “subpackage” of “,” in actual fact it is not. It’s just a naming convention, and there’s no way (for example) to “import everything from on down.”

Every class is in one (and only one) package. This must be specified in *both* of two ways: (1) the first (non-comment) line of the file must be a **package declaration** like “`package` ”, and (2) the `.java` file itself must be physically in a directory called “.”[^31]

If a class has no `package` statement, then it is considered to be in “the default package,” which just means “the package with no name.”

</div>

<a id="visibility-levels" name="visibility-levels"></a>

[^31]: If you forget either one of these two things, or make them incompatible with each other, your code will be officially unreachable by any Java program. (Yes, that was a dumb design decision on Java’s part.)

### 6.3.2 Visibility levels

Okay, back to visibility. Let’s look at the syntax and the operational implications of the different visibility levels in Figures [6.11](#fig-visibilityLevels) (for methods and inst vars) and [6.12](#fig-visibilityLevelsClasses) (for classes themselves).

<figure id="fig:visibilityLevels">
<table>
<tbody>
<tr>
<td style="text-align: center;">private</td>
<td style="text-align: center;"><code>private</code></td>
<td style="text-align: center;"><strong>–</strong></td>
<td style="text-align: left;">the class itself</td>
</tr>
<tr>
<td style="text-align: center;">package</td>
<td style="text-align: center;">(none)</td>
<td style="text-align: center;"><strong></strong></td>
<td style="text-align: left;">any class from same package</td>
</tr>
<tr>
<td style="text-align: center;">protected</td>
<td style="text-align: center;"><code>protected</code></td>
<td style="text-align: center;"><strong>#</strong></td>
<td style="text-align: left;">the same package, or subclass<a href="#fn1" class="footnote-ref" id="fnref1" role="doc-noteref"><sup>1</sup></a></td>
</tr>
<tr>
<td style="text-align: center;">public</td>
<td style="text-align: center;"><code>public</code></td>
<td style="text-align: center;"><strong><span class="math inline">+</span></strong></td>
<td style="text-align: left;">any method anywhere</td>
</tr>
</tbody>
</table>
<figcaption>The four Java visibility levels for <em>methods and inst vars</em>.</figcaption>
</figure>
<section id="footnotes" class="footnotes footnotes-end-of-document" role="doc-endnotes">
<hr />
<ol>
<li id="fn1"><p>A “subclass” has to do with the topic of <strong>inheritance</strong> in OO, which we will cover in gory detail in Chapters <a href="#ch-inheritance">11</a> and <a href="#ch-inheritance2">12</a>. For now, I just want to make the table complete.<a href="#fnref1" class="footnote-back" role="doc-backlink">↩︎</a></p></li>
</ol>
</section>

<figure id="fig:visibilityLevelsClasses">
<table>
<tbody>
<tr>
<td style="text-align: center;">non-public</td>
<td style="text-align: center;">(none)</td>
<td style="text-align: center;">(none)</td>
<td style="text-align: left;">only classes in same package</td>
</tr>
<tr>
<td style="text-align: center;">public</td>
<td style="text-align: center;"><code>public</code></td>
<td style="text-align: center;"><strong><span class="math inline">+</span></strong></td>
<td style="text-align: left;">any class anywhere</td>
</tr>
</tbody>
</table>
<figcaption>The two Java visibility levels for <em>classes</em>.</figcaption>
</figure>

Now it’s important to understand that unlike multiplicity, visibility modifiers make a statement about *classes*, not *objects*. Also, crucially, visibility is about the very *existence* of the method, inst var, or class, not its *value.* This is very commonly misconstrued, so let me clarify with an example.

Suppose a class diagram included the class in Figure [6.13](#fig-visAboutClasses). Here, for the first time, we see visibility modifiers in action. In particular, the `numHits` and `numAtBats` inst vars are both marked as private, while the `isBetterThan()` method is public.

<figure id="fig-visAboutClasses">
  <a id="fig-visAboutClasses" name="fig-visAboutClasses"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/visAboutClasses.svg" alt="A class whose components bear visibility annotations." width="640" /></p>
  <figcaption><strong>Figure 6.13: </strong>A class whose components bear visibility annotations.</figcaption>
</figure>
<p>&nbsp;</p>

Here’s the kind of client code we want to make possible with this method:

```
...
    Ballplayer jeter = new Ballplayer("Jeter");
    Ballplayer arod = new Ballplayer("Rodriguez");
    if (jeter.isBetterThan(arod)) {
        System.out.println("Sign Jeter to a zillion dollars!");
    }
    ...
```

Let’s inspect the *inside* of the `.isBetterThan()` method (*i.e.*, its implementation). Suppose it reads like this[^32]:

```
class Ballplayer {
    private int numHits;
    private int numAtBats;
    ...
    public boolean isBetterThan(Ballplayer other) {
        double myBA = ((double)this.numHits)/this.numAtBats;
        double otherBA = ((double)other.numHits)/other.numAtBats;
        if (myBA > otherBA) {
            return true;
        } else {
            return false;
        }
    }
    ...
}
```

Now the key line I want to draw your attention to is the *second* line of the method. It reads:

    double otherBA = ((double)other.numHits)/other.numAtBats;

My question to you, dear reader, is this: do you think this line ought to compile without errors, or no? Take a moment to consider your answer.

Many, many students assume this line will *not* compile cleanly. Here’s their reasoning: “We’re calling `.isBetterThan()` on a particular `Ballplayer` object (say, `jeter`). And we’re passing another `Ballplayer` object as a parameter (say, `arod`). Now both `numHits` and `numAtBats` are marked **`private`** in the class. Therefore, `arod`’s values for these should be protected from, and unavailable to, the `jeter` object. It stands to reason that this will not be allowed. Otherwise, we’d be allowing one object to access another object’s private data.”

This sounds so eminently reasonable, and yet it is dead wrong. Here’s why:

- A “private” inst var does <u>not</u> mean that one object’s *value* is hidden from another *object*.

- A “private” inst var <u>does</u> mean that the very *existence* of one class’s inst var is hidden from other *classes*.

In other words, it’s not a “data privacy” thing like keeping your information inaccessible to creepy people online. Instead, it’s a *code encapsulation thing* that prevents one class from making (and thereafter depending upon) assumptions about another class’s design decisions. In terms of the online creep example, here’s how I’d explain it:

- Making `SSN` (Social Security Number) a private inst var of the `Person` class does <u>not</u> mean that one `Person` object cannot find out another `Person` object’s SSN.

- Making `SSN` a private inst var of the `Person` class <u>does</u> mean that `Dog`s, `Website`s, `CreditCard`s, *etc.* don’t even know that people *have* Social Security Numbers.

In yet other words, visibility is about *variables* and *classes*, not *values* and *objects*.

The code above does compile cleanly for one simple reason: it’s a method of the `Ballplayer` class. Any method of the `Ballplayer` class can talk about any inst var or method of the `Ballplayer` class, regardless of which particular object is in view.

To complete the example, here’s some code which indeed does *not* compile because of those private `numHits` and `numAtBats`:

```
class Team {
    private ArrayList<Ballplayer> roster;
    ...    
    public void printRoster() {
        System.out.println("Name          Hits    ABs");
        for (Ballplayer b : roster) {
            System.out.println(b.name + "     " + b.numHits +
                "  " + b.numAtBats);
        }
    }
    ...
}
```

<div class="samepage">

When we try to compile it, the `println()` statement inside the `for` loop barfs with:

    Team.java:25: error: numHits has private access in Ballplayer
        System.out.println(b.name + "     " + b.numHits +
                                               ^
    Team.java:26: error: numABs has private access in Ballplayer
            " " + b.numABs);
                   ^

as we would expect. It’s because the offending code is a `Team` method, not a `Ballplayer` method, and therefore cannot refer to any of `Ballplayer`’s private components (inst vars or methods).

</div>

The same mechanic is at play with methods as it is with inst vars: no code in a class can *call* a method unless it has visibility to that method, as specified in the rightmost column of Figure [6.11](#fig-visibilityLevels).

If you’re wondering why it would ever make sense to have a private method, the answer is: as a helper method, for other (perhaps public) methods of that class to call internally. Having lots of short methods to perform basic tasks, but not exposing those methods outside the class, is one sign of a good designer.

<a id="which-visibility-level-to-choose" name="which-visibility-level-to-choose"></a>

[^32]: Apologies to baseball fans for the gross simplification of reducing an entire player’s “goodness” down to his or her batting average. Of course in real life there are all kinds of other stats that come into play here – slugging percentage, base running stats, defensive ability, *etc.* – as well as impossible-to-quantify aspects like teamwork, inspiration, and clubhouse chemistry.

### 6.3.3 Which visibility level to choose

Both inst vars and methods can technically have any of the four visibility levels assigned to them from the table in Figure [6.11](#fig-visibilityLevels). Here are the rules (and strong suggestions) to keep in mind:

1.  Always make all instance variables `private`[^33]. That’s the easiest design decision you’ll ever make. **Public instance variables unacceptably sacrifice encapsulation.**

2.  Always make methods “as private as possible.” This promotes encapsulation and reduces dependencies. When in doubt, err on the side of the *higher* entry in Figure [6.11](#fig-visibilityLevels), not the lower. If it turns out you must make it more accessible later on, you can always move its visibility lower on the chart without breaking anything. The reverse is not true.

Lastly, a word about package-level visibility. There may be design decisions you make (namely, certain methods you create on a class) that you don’t necessarily want to make publicly accessible to all users of the class, yet which it does make sense to make available to the other classes that are collaborating with that class. Package-level visibility was designed for this purpose. Note that there is no Java keyword for it: it’s the default. This is because Gosling & Co. (the designers of Java) were proud of the package concept and wanted to promote its use among Java developers as much as possible. So you have to explicitly type if you want any other choice. I think package-level visibility is a neat feature, but is underutilized.

<a id="class-visibility" name="class-visibility"></a>

[^33]: Or possibly `protected`, if you intend to inherit from the class. See Chapter [12](#ch-inheritance2).

### 6.3.4 Class visibility

As shown in Figure [6.12](#fig-visibilityLevelsClasses), the notion of visibility also extends to entire classes in Java. But it’s simpler: either a class is public, or it’s not. If it’s public, any class anywhere can refer to it, and if it’s “non-public” (yep, that’s actually the term) it effectively has package-level visibility (*i.e.*, only other classes in its package can use it.)

Non-public classes thus play the same sort of role as private helper methods do: the public classes use them to help get their job done, but the non-public ones aren’t designed to be directly instantiated (or even seen) by the outside world. Their use in practice is somewhat rarer than private methods, but I encourage their use.

<a id="putting-it-all-together" name="putting-it-all-together"></a>

## 6.4 Putting it all together

All right, let’s close this chapter with a small but still full-blown class diagram that illustrates most of the above features. See if you can interpret all of Figure [6.14](#fig-fullClassDiag) correctly.

<figure id="fig-fullClassDiag">
  <a id="fig-fullClassDiag" name="fig-fullClassDiag"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/fullClassDiag.svg" alt="A full-blown class diagram. (The color is not part of UML; I only colored certain elements so I could refer to them in the text.)" width="840" /></p>
  <figcaption><strong>Figure 6.14: </strong>A full-blown class diagram. (The color is not part of UML; I only
colored certain elements so I could refer to them in the text.)</figcaption>
</figure>
<p>&nbsp;</p>

Here’s an incomplete list of things we know from the diagram. Each item’s color corresponds to an item in Figure [6.14](#fig-fullClassDiag):

1.  <span style="color: darkgreen">The `Ballplayer` class is public, and thus can be used by any class in any other package. The `Simulator` class isn’t, though, and can only be referenced by classes in the same package.</span>

2.  <span style="color: BurntOrange">Although anyone can use a `Team` object, only classes in this package can instantiate one. (And to do so, you must specify a city and a mascot.)</span>

3.  <span style="color: Turquoise">Any method that gets its hands on a `Ballplayer` can find out his/her age. But only methods of the `Ballplayer` class itself can change his/her age.</span>

4.  <span style="color: Red">Every `Team` object will have a private instance variable[^34] called `roster` which holds a collection (perhaps an `ArrayList`) of `Ballplayer` objects. Each of those `Ballplayer`s belongs to only a single `Team` object, but is not aware of which `Team` object that is (*i.e.*, `Ballplayer` objects don’t have an inst var of type `Team`)</span>.

5.  <span style="color: darkblue">There is a single integer variable `numTeams` which is shared among all objects of type `Team`. It is not visible to any other class.</span>

6.  <span style="color: Purple">Somewhere in the static `main()` method of the `Simulator` class we would expect to find code like this: “`new Ballplayer(` `someName, someAge)`”.</span>

7.  <span style="color: Brown">A `Simulator` holds on to some number of `Team` objects, probably in an instance variable, and each of those `Team`s belong only to it.</span>

Did you pick all those things out? If so, you can read a blueprint, and I foresee many beautiful buildings in your future!

<a id="the-singleton-pattern" name="the-singleton-pattern"></a>

[^34]: Notice that the “**–**” immediately before the word “roster” is a visibility modifier, indicating that the inst var that results from this association will be private.

