# 12 Inheritance (2 of 2)

I split what was once a long inheritance chapter into two. So you’re probably back from a snack break, a nap, or a game of Ultimate. Let’s get warmed up again.

A class diagram for a “Zoo” program is in Figure [12.1](#fig-zooClass). Study the code on the following page (Figure [12.2](#fig-zooCode)) and predict its output.

<figure id="fig-zooClass">
  <a id="fig-zooClass" name="fig-zooClass"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/zooClass.svg" alt="A class diagram for the Zoo program." width="720" /></p>
  <figcaption><strong>Figure 12.1: </strong>A class diagram for the Zoo program.</figcaption>
</figure>
<p>&nbsp;</p>

We have an `Animal` class with a number of subclasses, and one of them even has its *own* subclass. In each case, we override one, both, or neither of the base class’s methods.

<figure id="fig:zooCode">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>class Animal {                           class Bird extends Animal {
  public void makeNoise() {                public void makeNoise() {
    System.out.println(&quot;Growl!&quot;);            System.out.println(&quot;Chirp&quot;);
  }                                        }
  public void move(int dist) {             public void move(int dist) {
    for (int i=0; i&lt;dist; i++) {             System.out.println(&quot;Flap&quot;);
      System.out.print(&quot;tramp &quot;);          }
    }                                    }
    System.out.println();                
  }
}                                        class Duck extends Bird {
                                           public void makeNoise() {
                                             System.out.println(&quot;Quack&quot;);
class Cow extends Animal {                 }
  public void makeNoise() {              }
    System.out.println(&quot;Mooooo&quot;);        
  }
}                                        class Bear extends Animal { }


class Zoo {
  public static void main(String args[]) {
    ArrayList&lt;Animal&gt; zoo = new ArrayList&lt;Animal&gt;();
    zoo.add(new Animal());
    zoo.add(new Bird());
    zoo.add(new Cow());
    zoo.add(new Bear());
    zoo.add(new Duck());
    generateCacophony(zoo);
  }

  private static void generateCacophony(ArrayList&lt;Animal&gt; animals) {
    for (Animal a: animals) {
      a.makeNoise();
      a.move(3);
      System.out.println();
    }
  }
}</code></pre>
<figcaption>The Zoo program.</figcaption>
</figure>

<div class="samepage">

The output of the program, as you can easily verify, is:

```
Growl!
tramp tramp tramp 

Chirp
Flap

Mooooo
tramp tramp tramp 

Growl!
tramp tramp tramp 

Quack
Flap
```

</div>

Lots of top-down inheritance here. Notice that the `Bear` class is completely unchanged from its superclass: evidently, the generic animal behavior works fine for bears, at least as far as moving and making noise goes. This is not an error.

You also may have noticed that the `Bird`’s `.move()` method completely ignores its `distance` argument. That, too, is not a problem.

Finally, and most importantly, note that the `Duck` class does not override `.move()`, but its superclass (`Bird`) does, and so a `Duck` will “`Flap`” like ordinary `Bird`s do. The rule is: when a method is called on an object, the code in its class is called, unless the class doesn’t define that method. In that case, Java looks for the method in its immediate superclass, then its superclass’s superclass, *etc.* all the way up the inheritance hierarchy, calling the first one it finds. This makes sense: since a `Duck` **is-a** `Bird`, it is sensible to make it move like a `Bird` rather than like a generic `Animal`.

<a id="polymorphism" name="polymorphism"></a>

## 12.1 Polymorphism

This technique goes by a funny name, by the way: **polymorphism**. It’s one of those geeky-sounding words useful for slinging at parties when you want an annoying person to move away from you.

I define polymorphism (specifically, “subtype polymorphism,” which is what we’re dealing with here) as *transparently treating objects differently based on their type.* The word “transparently” means “without the programmer having to worry about it.”

Essentially, polymorphism is another way to think about top-down inheritance. We have a generic set of operations (like “move” and “make noise”), each of which can be personalized in custom ways by specific subclasses, but which clients can simply call at the desired times without having to be aware of those subclasses. “The right thing” simply happens based on the object’s type, without the programmer having to resort to a giant chain of if/else statements or some other monstrosity. This is because the language itself automatically dispatches the method call to the correct code.

In terms of the concrete zoo example, polymorphism basically says: “the way you direct any animal to make noise is the same: telling a duck to make noise uses the exact same code as telling a cow to make noise. Yet different things happen in each case, because of how Java enables the subtype-customization to take place."

<a id="instanceof-is-evil" name="instanceof-is-evil"></a>

### 12.1.1 `instanceof` is evil

It may help you understand this if I contrast it with a *non*-example of polymorphism.

Suppose we have a `Pokemon` class, instances of which represent various fictional fighting critters and their moves and stats. We also have a `Power` class used to represent a particular superpower like “thunder shock” or “hyperbeam.” Each special type of power will be its own subclass of `Power`, in true object-oriented inheritance style. And for this simple example, we’ll say that each `Pokemon` has just one “primary power” that it can use in combat. Whenever a `Pokemon` object’s `.attack()` method is called, it will use its primary power on the foe it is passed.

Figure [12.3](#fig-wrongPokemon) shows the **WRONG** way to code this. The `.attack()` method itself, in the `Pokemon` class, is scrutinizing its `primaryPower` object, figuring out what subclass it is and responding appropriately. You can see the (evil) Java `instanceof` operator in use here. It is a way of determining at run-time whether or not an object is of a particular class. **Using `instanceof` is almost always bad programming practice** since it violates encapsulation, reduces modularity, and eschews polymorphism. Among other things, this design creates a gigantic (and ever-growing, as more powers are added to the program) `if`/`else` chain to do the work that Java already does automatically. And that huge type-checking mechanism, besides being unwieldy and error-prone, is plopped right inside the `Pokemon` class, which is not the right place for it. (That code concerns various types of *powers*, not *Pokémon*.)

<figure id="fig:wrongPokemon">
<pre data-fontsize="\small" data-samepage="true" data-frame="single"><code>public class Pokemon {

    private Power primaryPower;

    public void attack(Pokemon foe) {
        if (this.primaryPower instanceof Thundershock) {
            // do the &quot;thundershock&quot; stuff to the foe
        }
        else if (this.primaryPower instanceof RoarOfTime) {
            // do the &quot;roar of time&quot; stuff to the foe
        }       
        else if ...
    }
}

public class Power {
    ...
}

public class Thundershock extends Power {
    ...
}

public class RoarOfTime extends Power {
    ...
}</code></pre>
<figcaption>The <span> <u><strong>WRONG</strong></u></span> way to implement Pokémon powers, using the <code>instanceof</code> operator.</figcaption>
</figure>

Figure [12.4](#fig-rightPokemon), on the other hand, shows a good, healthy, proper OO design for the Pokémon model. None of that `if`/`else` junk is even necessary, and the `Pokemon`’s `.attack()` method becomes a one-liner, as it should be. Java will automatically call the proper “thunder shock” code, “roar of time” code, “hyperbeam” code, or whatever, without us having to try to do its work for it. And adding a new `Power` is just a matter of creating a new, encapsulated subclass, with its own `.useAgainst()` code. Neither the `Power` superclass nor the `Pokemon` class need be disturbed by this addition. It all works seamlessly.

<figure id="fig:rightPokemon">
<pre data-fontsize="\small" data-samepage="true" data-frame="single"><code>public class Pokemon {

    private Power primaryPower;

    public void attack(Pokemon foe) {
        this.primaryPower.useAgainst(foe);
    }
}

public class Power {
    public void useAgainst(Pokemon foe) {
        // use the basic, default power on the foe
    }
}

public class Thundershock extends Power {
    public void useAgainst(Pokemon foe) {
        // do the &quot;thundershock&quot; stuff to the foe
    }
}

public class RoarOfTime extends Power {
    public void useAgainst(Pokemon foe) {
        // do the &quot;roar of time&quot; stuff to the foe
    }
}</code></pre>
<figcaption>The <span> <u><strong>right</strong></u></span> way to implement Pokémon powers, using subtype polymorphism.</figcaption>
</figure>

<a id="getting-abstract" name="getting-abstract"></a>

## 12.2 Getting abstract

<a id="abstract-methods" name="abstract-methods"></a>

### 12.2.1 Abstract methods

Okay, back to the Zoo example from p. . For each type of animal, it was up to the subclass to decide whether to override a method or not. If the subclass was happy with the base class’s behavior (like `Cow` was with `.move()`, or `Bear` was with everything) it could just ignore that method and default to ordinary animal behavior.

What if we had a method, though, where there was no reasonable default behavior to define? Let’s add a method `.getNumChromosomes()` which will return the number of DNA molecules in that species. Unlike making noise, which we might plausibly say is “growling, unless further specified for a particular animal,” perhaps there isn’t any “default number of chromosomes” that makes sense.[^42]

Note that we still want to be able to call `.getNumChromosomes()` on *any* `Animal`, no matter what type. So it’s no good to just leave the method out of the `Animal` class and only define it on subclasses.

The solution to our dilemma is to make `.getNumChromosomes()` an **abstract method**. “Abstract” means that even though it’s defined in a superclass – with a name, parameter list, and return type – there’s not actually any *code* for it there! Here’s what it looks like:

```
class Animal {     // (not finished yet...)
    abstract public int getNumChromosomes();
    ...
}
```

It looks a little strange, with a semicolon prematurely truncating the method signature. But by doing this, we’re declaring that even though there’s no method *body* for `.getNumChromosomes()` in the `Animal` class, we still want to be able to call it on an `Animal`. Individual subclasses provide their own implementation; for example:

```
class Cow extends Animal {
    public int getNumChromosomes() {
        return 60;
    }
    ...
}
```

Notice that the subclasses do *not* include the keyword `abstract` on the method.

<a id="abstract-classes" name="abstract-classes"></a>

[^42]: Consider: a fruit fly has only 8 chromosomes, while a tasmanian devil has 14, a human has 46, a potato 48, a silkworm 56, and a catfish 104. Given these examples, what default value would have any merit?

### 12.2.2 Abstract classes

Now I know what you’re thinking. “This is all fine, but what if we have a plain-old-`Animal` object and call `.getNumChromosomes()` on it?”

```
Cow c = new Cow();
    int numc = c.getNumChromosomes();   <-- returns 60
    Animal a = new Animal();
    int numa = a.getNumChromosomes();   <-- ???
```

There’s no code to run for a generic `Animal`, so what value would we get back?

This is indeed a dilemma, and Java solves it in the only sensible way: it says *you can’t make a plain-old-`Animal` anymore.* The rule is: if any method of a class is abstract, **the class itself must be abstract**, which means it is *un-instantiatable.* In other words, the Java compiler forces us to amend our `Animal` class as follows:

```
abstract class Animal {                         
    public void makeNoise() {            
        System.out.println("Growl!");      
    }                                    

    public void move(int distance) {     
        for (int i=0; i<distance; i++) {   
          System.out.print("tramp ");      
        }                                  
        System.out.println();              
    }

    abstract public int getNumChromosomes();
}                                      
```

If we ever try to write the code “`new Animal()`”, Java will (rightly) stop us with a compilation error.

```
Animal.java:5: error: Animal is abstract; cannot be instantiated
        new Animal();
        ^
1 error
```

<div class="samepage">

Note that every instantiatable subclass needs to be non-`abstract`, and therefore *it must have a body for every one of its methods*, defined in either itself or in one of its superclasses. For example, as soon as we add the `abstract` `.getNumChromosomes()`, our `Cow.java` suddenly won’t compile either:

```
Cow.java:4: error: Cow is not abstract and does not override abstract
method getNumChromosomes() in Animal
    class Cow extends Animal {}
    ^
1 error
```

</div>

So we’ll need to define `.getNumChromosomes()` in `Cow` and `Bear` (or else make them `abstract`). What about `Duck` and `Bird`? It depends on which of these classes (if either) we want to be `abstract`. If we want to be able to “`new Bird()`” and also “`new Duck()`”, then at *least* `Bird` will have to provide a `.getNumChromosomes()` method. (And `Duck`’s would be optional. If in fact `Duck`s have a different number of chromosomes than ordinary `Bird`s, we’d want to also make one on the `Duck` class.) If, on the other hand, we’re happy for `Bird` to be abstract (and thus un-instantiatable), we could choose to define it *only* on `Duck` and call it a day. It all depends on what makes sense for the domain.

Putting all this abstract stuff together, here are the rules:

1.  A class cannot be instantiated if it’s declared `abstract`. (Only its subclasses possibly can be.)

2.  If there is any `abstract` method on a class, the class itself must be declared `abstract`.

3.  If a class `A` inherits from some other class `B`, and `B` has abstract method(s) on it, `A` must provide implementation(s) for all of those methods, or else `A` be declared `abstract` as well.

<a id="uml-notation" name="uml-notation"></a>

### 12.2.3 UML notation

There are two different ways to mark a method or class as `abstract` in UML. One is to put the name of the method or class in italics. That works well if you’re using a design tool like ArgoUML or Rationale Rose to create your diagrams. Otherwise, if you’re doing it by hand, you add a (“$`\ll`$abstract$`\gg`$”) stereotype. I’ve shown both approaches in Figure [12.5](#fig-zooClassAbstract).

<figure id="fig-zooClassAbstract">
  <a id="fig-zooClassAbstract" name="fig-zooClassAbstract"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/zooClassAbstract.svg" alt="Using italics, and the \llabstract\gg stereotype, to indicate abstract classes and methods." width="720" /></p>
  <figcaption><strong>Figure 12.5: </strong>Using <em>italics</em>, and the <span
class="math inline">≪</span>abstract<span class="math inline">≫</span>
stereotype, to indicate abstract classes and methods.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="thats-just-super" name="thats-just-super"></a>

## 12.3 That’s just super

<a id="calling-a-superclasss-methods-with-super-" name="calling-a-superclasss-methods-with-super-"></a>

#### Calling a superclass’s methods with “`super.`”

Occasionally, it will make sense for a method in a class to explicitly call a method in its superclass. For instance, suppose we said, “When asked to make noise, a `Duck` should ‘`Quack`’ but then *also* do whatever ordinary `Bird`s usually do.” We would write that as follows:

```
class Duck extends Bird {
    public void makeNoise() {
        System.out.println("Quack");
        super.makeNoise();
    }
}
```

The “`super.`” prefix (pronounced “super dot”) says to call the version of `.makeNoise()` that’s defined in the `Bird` class, not the `Duck` one. (And a good thing, too: otherwise we’d have an infinite loop with `.makeNoise()` repeatedly calling itself!) Written this way, a `Duck` will make this noise:

```
Quack
  Chirp
```

As another example, we might define a class `Chipmunk` that moves twice as rapidly as normal animals. If we defined its `.move()` method thus:

```
class Chipmunk extends Animal {
    public void move(int distance) {
        int doubleDist = distance * 2;
        super.move(doubleDist);
    }
}
```

then calling `.move(3)` on a `Chipmunk` object would print this:

```
tramp tramp tramp tramp tramp tramp
```

By the way, students often have a question here, and maybe you do too. They ask whether they can call `super.super.move()` to invoke the “grandparent’s method.” The answer is **no**, for reasons having to do with encapsulation. It’s fine for a `Duck` to know it’s a subclass of `Bird`, but it shouldn’t know what `Bird`’s superclass is, nor even that `Bird` *has* a superclass. That knowledge (which we would be baking in to our program through a “`super.super.`” call) is outside the realm of the `Duck` class, and therefore should not be known to it. If later, for instance, we refactor our code and make `Bird` its own class instead of inheriting from `Animal`, `Duck` would break if it had a “`super.super.`”.

<a id="invoking-a-superclasss-constructor-with-super-no-dot" name="invoking-a-superclasss-constructor-with-super-no-dot"></a>

#### Invoking a superclass’s constructor with “`super`” (no dot)

You’ve known ever since p.  that whenever an object is instantiated, one of that class’s constructors is called. This is indeed the case, but here’s a new wrinkle: when an object is instantiated, *a constructor in its superclass is also called.* This is because in order to “set up” the `Duck` stuff (initialize its inst vars, *etc.*), we also need to set up its `Bird` stuff, and for that matter its `Animal` stuff. Since a `Duck` **is-a** `Bird`, which in turn **is-a** `Animal`, it’s imperative that we have a valid `Animal` object before trying to make it a special kind of `Animal` (and similarly, a valid `Bird` before we make a special kind of `Bird`).

This usually happens automatically, but can need some special coaxing if you’re passing arguments to constructors. An example is the code snippet in Figure [12.6](#fig-inhConstrCode) (whose class diagram is in Figure [12.7](#fig-inhConstrClass)). Here, the only constructor for the `Person` class is one that takes a `String` argument; hence, we must pass it a `String` if we want to instantiate one. In the `Student` constructor (which takes a couple arguments of its own) we call “`super(name)`” which passes the `name` the subclass was given and passes it up to its superclass’s constructor. In the `Prof` constructor, we take a `"Dr. "` on to the front of the name before passing it the superclass. Note that there’s no “dot” after these `super()`s; that’s how we indicate we want to call the constructor, rather than an ordinary method.

Somewhat weirdly, in Java the call to `super()` must be the *first* line of the constructor. That’s because Java says, “a `Student` is a special type of `Person`. So if you want to be a `Student`, you have to first be a fully-baked `Person`. Only then will we get around to the `Student`-specific stuff.” (Note this restriction does *not* apply to “`super.`” (“super dot”) method calls; they can be put anywhere.)

<figure id="fig:inhConstrCode">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>class Person {                    
    private String name;          
    protected Person(String n) {           class Prof extends Person {
        this.name = n;                         private String dept;
    }                                          Prof(String n, String d) {
}                                                  super(&quot;Dr. &quot; + n);
                                                   this.dept = d;
class Student extends Person {                 }
    private double gpa;                    }
    private int year;
    Student(String name, int year) {
        super(name);
        this.gpa = 0.0;
        this.year = 1;  // Freshman
    }
}</code></pre>
<figcaption>The interaction between constructors when inheriting.</figcaption>
</figure>

One other thing on this `Person`/`Prof`/`Student` example: we have defined the `Person` constructor to have **`protected`** visibility. As you may recall from Figure [6.11](#fig-visibilityLevels) on p. , `protected` visibility (denoted in UML with a hashtag) means that it can only be called by a class in the same package *or a subclass*. It’s useful in situations like this that involve inheritance: by making the `Person` constructor `protected`, we’re saying that no one outside the package can instantiate a plain-old `Person`: instead they must instantiate a subtype, which can then call the constructor from below. This is related, but not quite the same, as declaring a method `abstract`. (The difference being that `abstract` classes can’t be instantiated *anywhere*, even in the same package.)

<figure id="fig-inhConstrClass">
  <a id="fig-inhConstrClass" name="fig-inhConstrClass"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/inhConstrClass.svg" alt="The class diagram for Figure 12.6." width="720" /></p>
  <figcaption><strong>Figure 12.7: </strong>The class diagram for Figure <a href="#fig-inhConstrCode">12.6</a>.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="sec-interfaces" name="sec-interfaces"></a>

## 12.4 Pure abstraction: Java interfaces

We’ve now seen several examples of superclasses. Sometimes they have all concrete (opposite of abstract) methods, and a subclass can pick and choose which ones it wants to override. Sometimes, they have one or more `abstract` methods, which the subclass *must* override, or else be un-instantiatable.

What if we push that idea all the way in the abstract direction: a “pure” abstract class, with only abstract methods? Is that any use?

Yes, and probably more than you realize right now. I’ll get to the reasons this is so powerful in a page or two, but for now let’s just learn the syntax. In Java, instead of a pure abstract class, you can create something called an **interface**, which is essentially the same thing but which gives considerable more flexibility. An interface is a template of sorts, with *no instance variables* and *no method bodies*. Classes that **implement** an interface promise to create a method body for each of the methods in the interface.

In UML (see Figure [12.8](#fig-interface)), an interface looks almost exactly like a class. The only differences are: (1) there are (sometimes[^43]) only two compartments instead of three, and (2) the **stereotype** $`\ll`$interface$`\gg`$ appears in the name box (recall “stereotypes” from p. ).

<figure id="fig-interface">
  <a id="fig-interface" name="fig-interface"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/interface.svg" alt="Two classes that implement interfaces." width="720" /></p>
  <figcaption><strong>Figure 12.8: </strong>Two classes that implement interfaces.</figcaption>
</figure>
<p>&nbsp;</p>

We indicate “implements an interface” with a *dashed* line that otherwise looks exactly like an inheritance arrow (recall Figure [11.4](#fig-inheritanceArrows) from p. ).

In Figure [12.8](#fig-interface), both of the classes in our racers application need to store and load objects from the database. Hence, both of them implement the `Storable` interface, which defines two methods, one for storing and one for loading. The code for that much would look like:

```
interface Storable {
    void store(DBConn c);
    void load(DBConn c);
}

class Race implements Storable {       class Runner implements Storable {                        
    private Date date;                     private String name;
    private String loc;                    private String gender;
    private int maxRunners;                public void store(DBConn c) {
    public void store(DBConn c) {         ...
        ...                                }
    }                                      public void load(DBConn c) {
    public void load(DBConn c) {          ...
        ...                                }
    }                                  }                                          
}                                       
```

Some Java syntax idiosyncrasies: an `interface` has only method signatures (return type, method name, parameter lists) followed by a semicolon, just as with abstract methods. However, the methods are *not* marked as `abstract`, nor `public` nor anything else. Note also that we don’t say the class “`extends`” the interface, but rather “`implements`” it.

In the same figure, we have `Runner` also implementing another interface: `Participant`. Presumably there are also other types of participants (volunteers, walkers, wheelchair racers, walkers, rock bands that play on the sidewalks) that can `.register()` for races, and if they want to be able to participate, their classes must implement this one-method interface. We augment the code as follows:

```
interface Participant {
    int registerFor(Race r);
}

class Runner implements Storable, Participant {                        
    private String name;
    private String gender;
    public void store(DBConn c) {
         ...
    }
    public void load(DBConn c) {
         ...
    }
    int registerFor(Race r) {
        ...
    }
}                                            
```

Take note of the fact that the `Runner` class definition has *two* `interface` names in its declaration line, separated by a comma.

And that takes us, at last, to the reason Java `interface`s matter: ***because a class can implement more than one of them.***

You might be thinking, “okay, but couldn’t we just have inherited from more than one abstract class, and accomplished the same thing without this new ‘interface’ notion?” The answer is **no**: Java does not allow **multiple inheritance**, which is when a class has more than one superclass. The reasons are somewhat lengthy to explain, and will be omitted here, but suffice to say that languages that choose to support multiple inheritance (C++ is among them) have some knotty problems to solve. For instance, what if class `A` inherits from both `B` and `C`, and both `B` and `C` have their own `.doThis()` method. What code, then, would this line trigger?

```
A a = new A();
        a.doThis();       <-- ? Whose "doThis()"?
```

How can it choose between `B`’s and `C`’s perfectly acceptable implementations of `.doThis()`? Or should it run both of them, and if so in what order?

James Gosling and the other designers of Java took a look at this problem and decided that multiple inheritance wasn’t worth the hassle. I happen to think they were right, and for one simple reason: although programmers often want to use multiple *top-down* inheritance, they rarely want to use multiple *bottom-up* inheritance. And it’s the latter that gives rise to all the paradoxes and strange corner cases. As long as a class simply wants to masquerade as one of several different things (as opposed to wanting to steal method implementations and inst vars from more than one superclass), “multiple inheritance” turns out not to be a big deal. One of Java’s big wins was allowing multiple interfaces to be implemented, not multiple classes to be inherited from, thereby sidestepping the whole issue.

<div class="samepage">

So the bottom line is that in Java, a class can *inherit* from only one class, but it can *implement* as many interfaces as it likes. If you do both, you declare yourself like this:

```
class Runner extends Athlete implements Participant, Storable {
    ...
}
```

</div>

Put another way, you only have one inheritance relationship to “spend,” so use it wisely. Only inherit from something if it truly is an “**is-a**” relationship, and there’s meaningful code you get to reuse by so doing.

<a id="example-java-lang-comparable" name="example-java-lang-comparable"></a>

[^43]: Designers aren’t consistent about this, I’ve found. Some do include all three compartments for an interface, even though the middle one must by definition be empty.

### 12.4.1 Example: `java.lang.Comparable`

Here’s an example of the kind of thing that interfaces make easy. Recall our `ReservationSystem` example from section [10.3.1](#sec-resortExample) (on p. ). We had a class called `Resort` that represented high-falutin’ vacation destinations. It had inst vars like `name`, `desc`, `phone`, `rating` (from 1 to 5 stars) and `cost` (from \$ to \$\$\$\$).

We also sketched a `ReservationSystem` class that would travel agents to browse available rooms, book hotels for customers, *etc.* We’ll use a **has-a** relationship for that (see Figure [12.9](#fig-resortClass)).

Now one of the things `ReservationSystem` is likely to want to do is *sort* the `Resort` objects in its list. There’s a function in `java.util.Collections` class called `sort()` that does just that, in fact. We’d like to write code like this:

```
class ReservationSystem {
    private ArrayList<Resort> resorts;
    ...
    private void printAvailableResorts() {

        // Determine availability...

        java.util.Collections.sort(resorts);

        // Print results...
    }
}
```

<figure id="fig-resortClass">
  <a id="fig-resortClass" name="fig-resortClass"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/resortClass.svg" alt="Using the Comparable interface to enable sorting." width="720" /></p>
  <figcaption><strong>Figure 12.9: </strong>Using the <code>Comparable</code> interface to enable sorting.</figcaption>
</figure>
<p>&nbsp;</p>

The trouble is, even though `Collections` has an efficient, bug-free sorting algorithm all coded up for us to use, it doesn’t know *what “sorted” means for `Resort`s.* For a list of integers, we’d expect “sorted” to mean “in numerical order.” For `String`s, we’d expect alphabetical order. But what about `Resort`s?

It turns out that `Collections.sort()` works for any collection of objects that implement the `Comparable` interface from `java.lang`. That interface has just one method, `.compareTo()`, which compares the object it’s called on with another object. The specification says it should return a negative number if `this` should come before the argument in sorted order, and a positive number if the argument should come first.

Let’s say we want to sort our `Resort`s alphabetically by name. Then we could just write:

```
class Resort implements Comparable<Resort> {
    private String name, desc, phone;
    private int rating, cost;
    ...
    public int compareTo(Resort r) {
        return this.name.compareTo(r.name);
    }
}
```

It’s a weird-looking one-liner, but what this `.compareTo()` implementation does is pass the buck to its `name` field. It says, in effect, “if you want to know whether I come before or after the resort `r`, just look at whether my `name` comes before or after `r`’s `name` alphabetically.”

Or, perhaps I want to sort by decreasing rating (5 stars first, 1 star last). Then I could write:

```
class Resort implements Comparable<Resort> {
    private String name, desc, phone;
    private int rating, cost;
    ...
    public int compareTo(Resort r) {
        return r.rating - this.rating;
    }
}
```

Now, if I’m a 4-star hotel and `r` is a 2-star hotel, `r.rating - this.rating` will be a negative number, putting me first.

You could detect equal ratings and break the tie by the cost, or sort by phone number, reverse length of `desc`ription, or anything else you dream up. The magic here is that we decoupled the sorting algorithm from the details of how objects are compared. The `Collections.sort()` method is perfectly happy as long as we keep our promise to implement `Comparable` and provide a way to compare two `Resort` objects.

<a id="java-lang-object" name="java-lang-object"></a>

## 12.5 `java.lang.Object`

One other difference between C++ and Java is that Java has a **single-rooted inheritance hierarchy**. This means that in Java, if you trace *any* class’s ancestry up from superclass to superclass, you eventually reach a common point. That point is called the `Object` class from the `java.lang` package. *All* classes, regardless of who wrote them, are ultimately subtypes of `Object`.

It doesn’t seem that way when we look at the code, since we saw “`class Bear extends Animal`” yet “`class Animal`...(extends nothing, presumably)”. But if you don’t explicitly list a subtype via `extends`, Java implicitly substitutes `Object` as the superclass.

This has a couple of nice benefits. For one, there are methods on the `Object` class that all objects are therefore guaranteed to inherit; among them are `.equals()` and `.toString()`. For another, it is possible to treat *all* objects indistinguishably in certain contexts. We saw this with the pre-generic collection classes like `ArrayList`. The reason we can have a plain `ArrayList` hold absolutely anything – say, two `String`s, three `Ballplayer`s and a `Duck` – is that the list is treating them all as the ultimate supertype (`Object`), in true top-down inheritance fashion. In C++ there isn’t really any way to do that, since if you have two classes that don’t explicitly inherit from a common type, then as Steely Dan says, they simply “got nothing in common.”

<a id="the-factory-pattern" name="the-factory-pattern"></a>

