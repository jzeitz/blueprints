# 3 Classes and objects

Java is called an “object-oriented” programming language. Now if *I* were King of the World, I would have called it a “*class*-oriented” language instead. That’s because in Java, you don’t write code for objects, but for *classes*, and the code then defines the behavior of the objects that are based on them.[^13] You’ll sometimes hear people mistakenly say stuff like, “I wrote some code for the DatabaseConnection object today.” It makes me wince. They weren’t writing “code for the object,” but the code for a class.

<a id="terms" name="terms"></a>

[^13]: There are other languages, for instance JavaScript (no relation to Java), which do IMO deserve the term “*object*-oriented,” since you can create code for individual objects rather than classes, and not every object has to have a class at all.

## 3.1 Terms

So here’s a crucial pair of definitions. A **class** is a *category* of things. An **object** is a concrete *example* of a class. If “University” is a class, then “UMW” is an object; if “Course” is a class, then “CPSC 240” is an object. The difference is real, and it is vitally important to keep at the forefront of your mind as you begin your OO quest. Getting them mixed up is like Peter Venkman crossing the streams.

You’ll sometimes hear alternate definitions of these terms, like “a class is a template, and objects are copies of that template.” This is better than out-and-out confusion, but it still misses something important. It’s an operational definition, instead of a conceptual definition. It describes “class” and “object” in terms of the mechanical way the virtual machine carries out its duties, rather than in terms of their role in *modeling*, which is what OOA&D is all about.

In our world, every single software object will be a member of a category, and that category will define everything about its inner structure and rules of behavior.

By the way, an important near-synonym for class is **type**. (It’s only a *near*-synonym because primitive, non-classes like `int`s and `boolean`s are also types.) An important exact synonym for object is **instance**.

In addition to those nouns, an important verb in our vocabulary will be the term **instantiate**. It means “to actually create an object of a particular class.” Some people use words like **construct** or **create** for this, or even “`new`” (or “`new` up”) as a verb, but for the most part we’ll stick with instantiate.

<a id="sec-UMLclasses" name="sec-UMLclasses"></a>

## 3.2 A different kind of language

Classes and objects are among the basic building blocks of any OO program, and they will play a prominent role on various **UML diagrams**. UML (“Unified Modeling Language”) is a *design* language, not a programming language. It is expressed in visual diagrams, not streams of text. Even though it’s not text-based, though, and even though there’s no “compiler” forcing us to adhere to the syntax, it still has rules that must be followed, and precise meanings that can be inferred.

Figure [3.1](#fig-classObject) shows what a class, and an object, look like in UML. (I’m putting classes in yellow and objects in blue, but those colors aren’t part of UML itself, just the black-and-white stuff.) Both are boxes, but notice the class box has three compartments in it while the object box has two.

<figure id="fig-classObject">
  <a id="fig-classObject" name="fig-classObject"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/classObject.svg" alt="A class (left) and an object in UML." width="800" /></p>
  <figcaption><strong>Figure 3.1: </strong>A class (left) and an object in UML.</figcaption>
</figure>
<p>&nbsp;</p>

<a id="classes-in-uml-the-first-two-compartments" name="classes-in-uml-the-first-two-compartments"></a>

### 3.2.1 Classes in UML: the first two compartments

Let’s look at the class in detail. In the top box is its name; so far so good. One thing to point out, though, is that in Java, *the names of all classes are **Capitalized**.* Don’t ever violate this rule, for convention’s and confusion’s sake!

The second compartment has the class’s **instance variables**. You’ll hear people use other terms for these like like “member variables” and even “class variables,” but I strongly prefer instance variables (or “inst vars” for short) and here’s why: *every instance of a class has its own copy of its instance variables.* This truth is absolutely fundamental to OOP, and it’s worth re-reading that sentence again and again until it’s part of your core being. As you know, declaring a plain-ol’ variable like “`int x;`” creates a single storage location in which a value can be stored. But declaring an *instance* variable is a far-reaching choice that destines every `Car` (or whatever) that will come about in the future to have its own copy of that variable. It’s our way of defining the very structure of Cars in perpetuity.

One slight headache is that the UML syntax differs from Java’s a bit: instead of listing the variable’s type and then its name, we reverse them, we use a colon instead of a space, and we omit the semicolon. Otherwise, it’s pretty straightforward to interpret that second compartment.

<a id="mentionStatic" name="mentionStatic"></a> By the way, one important piece of syntax in that second compartment is an <u>underline</u>. If an inst var is underlined, then it actually isn’t an “instance variable” after all: it’s a **class variable**. This means that *there’s only one shared variable for the entire class, rather than a different variable for each object.* In Figure [3.1](#fig-classObject), the integer `num` variable is the only underlined one. So even though every `Car` has its own `make`, `model`, `odo`meter reading, *etc.*, they all share one `num` (which presumably represents the total number of `Car` objects instantiated so far). This makes sense, since after all such a variable is not specific to a certain `Car`. We’ll see that in Java, class variables are created by using the “`static`” keyword where the variable is declared.

<a id="classes-in-uml-the-third-compartment" name="classes-in-uml-the-third-compartment"></a>

### 3.2.2 Classes in UML: the third compartment

The third compartment isn’t much harder: it contains the **methods** for the class. Like everything it seems, programmers have multiple terms for this too: they’re called **member functions** or **class functions** on occasion. We’ll stick with **method**.

<a id="functions-vs--methods" name="functions-vs--methods"></a>

#### Functions vs. methods

Many programming languages (including Python and C++) allow the programmer to create **functions**, which are coherent chunks of code that can be **called**, **passed** **arguments**, and **return** a value. You’ve undoubtedly seen, and written, many such functions in your previous programming courses. They’re also sometimes called “**subroutines**.”

Java is somewhat strange in this regard in that you normally don’t write ordinary functions, but rather **methods**.[^14]

The crucial distinction between a method and a regular ol’ Joe function is this: while you can simply call a function to trigger it, you must call a method ***on an object***. In the example, we have a `fillUp()` method defined on the `Car` class. Since it’s not an ordinary function, but rather an OO method, we must call it on a particular instance of a `Car`. In Java code, this does *not* work:

<a id="callMethodOnObject" name="callMethodOnObject"></a>

        fillUp();        // NOPE

nor does this:

        Car.fillUp();    // NOPE

Instead, one must call `fillUp()` like this:

        johnsMercedes.fillUp();     // Correct!

where `johnsMercedes` is the name of a valid `Car` object, previously instantiated. This is what we mean by “calling `.fillUp()` ***on*** the `johnsMercedes` `Car` object.”

Beginners sometimes view this as a syntactic nuisance. It is not. It is fundamental to what your code *means*. Conceptually, it makes sense to have a particular car, and to fill it up. It does *not* make sense to say “hey universe, fill up cars” (which is what “`fillUp()`” seems to say) nor to say “hey Cars-in-general, fill yourself up” (which is what “`Car.fillUp()`” seems to say).

By the way, notice in the example I just gave, `johnsMercedes` is *not* capitalized. (The capital “`M`” in the middle doesn’t count; that’s just an artifact of camelCase, which is a way of making multiple words easier to read.) This is *always* true: in Java, object names should always begin with a lower-case letter.

Back to the third compartment. You can probably tell that the things inside the parentheses are arguments to the respective methods, with the same name-first-then-type colon-syntax, and you can probably tell that after the closing parenthesis, you have the return type of the function. All of this looks vaguely Java-like, and that’s because even though a UML diagram is technically programming-language-independent, language-specific things like `int` and `String` can’t help but creep in in practice. Our thoughts betray us.

<a id="page-instantiateConstructor" name="page-instantiateConstructor"></a>

[^14]: As we’ll see, adding the word “`static`” before a method declaration makes it a so-called “**static method**,” which *is* essentially a function.

#### Various “special” methods

A few of those methods are worthy of special note. The first one listed, called simply “`Car`”, is a very special kind of method called a **constructor** which we’ll be talking about a lot. Here’s an iron-clad rule which is fundamental to much that follows: *whenever an object is instantiated, one of its class’s constructors is called.* This happens automatically; it’s not something we have to do ourselves. (Java’s syntax for this, as we’ll see, makes it kind of look like we’re calling the constructor ourselves. This is a mixed blessing.) In Java, there are two things that “make” a method a constructor: (1) it must have exactly the same name as the class, and (2) it must have *no* return type. (Note that “no” return type is not the same as a `void` return type! I mean *no return type at all.*[^15])

By the way, just as a class can have multiple methods with the same name as long as those methods have different argument lists, so it can have multiple constructors subject to the same conditions. This is a very common practice, although in this first example we have only one `Car` constructor.

Also, just as in the second compartment, an <u>underline</u> indicates that the method “goes with the whole class, not with each object.” And just as before, this implies the use of the `static` keyword. A `static` method is essentially a function: *i.e.*, you *don’t* call it on an object. Instead, you just call it *on the class itself.* In the example above, `numCars()` method is `static`, which means that you could write “`Cars.numCars()`” to retrieve the number of `Car` objects that have been instantiated to that point. Static methods are quite rare, but they do arise occasionally, and are always indicated with an underline in UML.

The other methods I’ll draw your attention to are the ones that begin with “`get`”. People call these methods “**getters**,” and normally they simply return the value of the instance variable in question. Often one also has “`set`” methods to set the values of inst vars, although our example doesn’t have any of those. Btw, some people also call getters and setters **accessors**, and sometimes specifically call setters “**mutators**,” a term which always made me chuckle.

<a id="objects-in-uml" name="objects-in-uml"></a>

[^15]: If you mistakenly include the word `void` before your constructor when you write the code, it is officially no longer a constructor! It’s now just an ordinary method – weirdly named the same as the name of the class it’s in – which will *not* be automatically invoked at instantiation time as a constructor should. I once had a nasty bug at the eleventh hour of a software release because of this exact issue.

### 3.2.3 Objects in UML

Now let’s finally examine the blue box back on p. , which represents an object rather than a class. It has only two compartments, not three. That’s because there’s no need (in most OO languages) to say anything about an object’s methods when focusing on the object: after all, the methods are simply defined by the class, and are common to all instances of that class. It is important, however, to specify the current **state** of the object, which means the values, as of now, of all its instance variables. In the picture, you can see that there is a `Car` object in memory representing an old Chevy Malibu with a zillion miles on it and other suboptimal features.

Perhaps the strangest thing about a UML object is the top compartment. Notice that it says “`: Car`” (“colon-Car”), which is not a typo. Here’s the sitch. The top compartment of a *class* has the class’s name, since that’s all there is to say about it. The top compartment of an *object*, meanwhile, has the *object’s* name, followed by a colon and then its class. Just like we said “`make : String`” earlier, so here we can say “`johnsMercedes : Car`”.

Okay...but why, then, is Figure [3.1](#fig-classObject) missing the name before the colon entirely? Because we’ve chosen *not to name this object in the diagram.* It’s just “a Car” with certain properties, not a named Car. This may seem odd, but in fact 99% of the time we will do exactly this. And that’s because bizarrely, *objects don’t have names in Java*, even though it may seem at first that they do.

More on that later. For now, just accept the fact that UML diagrams can depict objects, and normally we don’t choose to specify the object’s name – only its type and its instance variable values.

<a id="the-value-of-design" name="the-value-of-design"></a>

### 3.2.4 The value of “design”

Before we move on to implementation, take a step back for a moment and consider the *information* contained in that Figure [3.1](#fig-classObject).

Suppose you were given the job to write a car maintenance tracking program, and you were getting started figuring out how to accomplish that. I think you’ll agree that if someone handed you that diagram, it would be valuable indeed. There’s no code in it *per se*, but a great deal of the work has already been done for you! You already know what to name your class, the names and types of all its constituent variables, and what methods its objects should support. With the diagram alone, I’d say 70% of the work has been done for you.

The blueprint communicates a ton of information about decisions that have already been made. With your structure defined, you now just need to bust out a hammer and some nails.

<a id="classes-in-java" name="classes-in-java"></a>

## 3.3 Classes in Java

In Java, every class is in its own file[^16] named the same as the name of the class (including the capital letter) with a `.java` extension. Operationally, we can use `vim` to create it and edit it:

    $ vim  Car.java

The skeleton of any class file – after the `package` and `import` statements we’ll talk about later (p.  and p. , respectively) – is the class definition, with curly braces:

```
class Car {
    
}
```

You may be used to putting the word “`public`” before the word `class` here. For now, we won’t do this, and I’ll encourage you to ditch the habit of making classes `public` by knee-jerk reaction. As we’ll learn, you want to lean towards making things “as private as possible” until you have reason to do otherwise.

<a id="instance-variables-in-java" name="instance-variables-in-java"></a>

[^16]: Technically there can be some exceptions to this, but don’t worry about them now.

### 3.3.1 Instance variables in Java

Instance variables go directly inside the class definition, and outside of any method:

```
class Car {
    String make, model;
    int yearsOld;
    int odo;
    double galsRemaining;
    double sizeOfTank;
    double gasMileage;    
}
```

You may be used to seeing the word “`private`” before each instance variable, and I do applaud that practice. More on that later. For now, we’ll leave it off just because it’s not necessary to compile. Realize that it’s not the word `private` that makes something an instance variable; rather, it’s the fact that it’s defined directly inside the class, rather than within a method.

<a id="constructors-in-java" name="constructors-in-java"></a>

### 3.3.2 Constructors in Java

Next on the diagram is our constructor. We put in the boilerplate to get us started:

```
class Car {
    ...

    Car(String make, String model) {

    }
}
```

and now for the first time we have to actually think.

A constructor, as I said, is automatically called whenever an object comes into existence. This is our “hook” to set up the object for success when methods are called on it later. Think of it this way: your constructor is called whenever a new object is about to come off the assembly line and enter the real world. Your job in the constructor is to do everything necessary to make sure it’s ready for prime time.

Often this will involve initializing the instance variables to reasonable values. Sometimes it will include other things, like registering its existence in some global repository of objects, or initializing a connection to a network, or writing itself to a database. The key question to ask yourself is, “what do I need to do to ensure this object is ‘legit’ and doesn’t break anything when it’s being used?”

<a id="analyze-this" name="analyze-this"></a>

### 3.3.3 Analyze `this`

In our case, initializing the instance variables are all we need to do in the constructor. First, let’s set the object’s `make` and `model` to what was passed:

```
class Car {
    ...

    Car(String make, String model) {
        this.make = make;
        this.model = model;
    }
}
```

If this is the first time you’ve seen the odd word “`this`” in a program, have a good chuckle. What a weird word choice! But Gosling & Co. chose this word to denote a central OO programming concept. The word “`this`” means one of two different things, and they both need to be memorized:

<div class="samepage">

<div class="shaded">

<div class="compactenum">

Inside a *constructor*, “`this`” means “the object that is currently being instantiated.”

Inside a *method*, “`this`” means “the object the method was called on.”

(Anywhere else, “`this`” is illegal.)

</div>

</div>

</div>

It’s weird and meta and self-referential, but it’s also necessary. We need to to have a name for “the very object I’m ‘in’ right now,” and “`this`” is our (awkward) name to refer to that.

So in our constructor, when we say “`this.make`” we mean “the `make` instance variable of this very object that is in the process of being birthed.” We set that to the `make` argument that was passed to the constructor. Ditto with `model`. Note: oftentimes (namely, when it’s unambiguous), using `this` is optional. But **in this book I’m *always* going to use `this` before instance variables, to drill home the point that they are very different from ordinary, local variables.** Just be aware that you’ll see code out in the wild where lazy programmers don’t always use `this` for inst vars, and you’ll be fine.

Now for our other inst vars. Some of them make sense to be set to zero:

```
class Car {
    ...
    Car(String make, String model) {
        this.make = make;
        this.model = model;
        this.yearsOld = 0;
        this.odo = 0;
        this.galsRemaining = 0.0;
    }
}
```

since brand new cars are in fact zero years old, have a 000000 odometer, and have no gas in their tank (maybe). Zero values for the other two don’t make sense, however; brand new cars still have a gas tank of a certain size, and they certainly get more than 0 mpg. For this example, I’m going to go with a very limited notion of automotive properties:

```
class Car {
    ...
    Car(String make, String model) {
        this.make = make;
        this.model = model;
        this.yearsOld = 0;
        this.odo = 0;
        this.galsRemaining = 0.0;
        
        if (make.equals("Chevy") || make.equals("GM")) {
            this.sizeOfTank = 21;
        } else {
            this.sizeOfTank = 13;
        }
        if (make.equals("Chevy") && model.equals("Malibu")) {
            this.gasMileage = 3;
        } else {
            this.gasMileage = 24;
        }
    }
}
```

I’m totally not bitter about my car’s gas mileage, by the way.

<a id="methods-in-java" name="methods-in-java"></a>

### 3.3.4 Methods in Java

The other methods follow a similar syntactic pattern. But it’s super important to keep this truth in the front of your mind: *because they are methods (not functions), they are called **on an object.*** That means that you can refer to instance variables inside of them – and when you do, you’re talking about *the instance variables of the object the method was called on.* Put another way, you’re talking about the instance variables of `this`.

<a id="client-code-and-thinking-reactively" name="client-code-and-thinking-reactively"></a>

#### “Client code” and thinking reactively

When you write methods in an OO program, you have to think reactively, not proactively. What I mean is this. When you write a procedural, old school program, you’re the one in control. You set the agenda. In your `main()` you say, “first do this, then do that; create these three variables, perform a computation, and then print the result.”

We all learned how to program this way. But in OO, you kind of have to think backwards from that. Writing a method isn’t like calling it; instead of giving orders, you’re providing a service to whoever called you. So when you write a method, you have to think, “okay, some other part of the code is now calling me, for reasons of its own. What do I do in response to that?”

Our term for “that other part of the code that is now calling me” is **client code** (or sometimes just “a **client**.”) The word “client” is used in a lot of different ways in high-tech, but here we just mean “the code that wants to use a particular object.” The word connotes a respected customer, whom we want to treat well.

Very well, some client code calls one of our methods. How should we react?

Often we’ll react by updating the object’s **state** to reflect what should happen to it as a result of the method being called. Sometimes we’ll produce (return) a value that is stored by the object in question or computed on the fly. Other times we’ll trigger some side effect, like printing to the screen, writing to a database, or calling some *other* method(s) on the same or a different object.

This is best seen through examples. Let’s implement[^17] the `.fillUp()` method first. Don’t think about Java; think about cars. If I fill up a car, what happens?

Does the make or model or mileage change? Of course not. The amount of gas in the tank does. And “fill ’er up” means to raise it to its maximum. The correct implementation of `.fillUp()`, then, is simply:

```
class Car {
    ...
    void fillUp() {
        this.galsRemaining = this.sizeOfTank;
    }
}
```

At the risk of repetition, note the word `this` before each of these variable names, indicating in each case that we mean “the inst var in this object by that name.”

In the same vein, we ask ourselves, “suppose some client code asks me what percentage full my tank is. What answer do I give?” The proper response involves these same two inst vars and a little math:

```
class Car {
    ...
    double getTankPerc() {
        return this.galsRemaining / this.sizeOfTank * 100;
    }
}
```

Some methods, like accessors, are no-brainers. Here’s a getter:

```
class Car {
    ...
    String getModel() {
        return this.model;
    }
}
```

If a client asks me what my model is, I just tell them my model, duh. A setter generally looks like this:

```
class Car {
    ...
    void setMake(String make) {
        this.make = make;
    }
}
```

Finally, what if a client instructs me to drive $`n`$ miles? How should my internal state be adjusted to reflect that?

This is the most difficult one, and again it requires you to think about cars rather than about Java. Mentally run through the variables we’ve chosen to represent a car, and ask yourself which ones need to change, and how? You’ll realize that the odometer and the gas tank level are the two we need to modify. When someone drives a car $`n`$ miles, the odometer needs to increase by $`n`$ miles (else it ain’t legal); also, the gas tank needs to be reduced by $`\frac{n}{m}`$ gallons, where $`m`$ is the car’s gas mileage in mpg. So here we go:

```
class Car {
    ...
    void drive(int numMiles) {
        double galsBurned = numMiles / this.gasMileage;
        this.galsRemaining -= galsBurned;
        this.odo += numMiles;
    }
}
```

(Recall that the “`-=`” operator in Java means “subtract the thing on the right-hand side permanently from the thing on the left-hand side”; in other words, “`x -= y;`” is a shorthand for, and exactly the same thing as, “`x = x - y;`”)

Now note that some of these variables have `this` before them, and others don’t, which distinguishes which are semi-permanent parts of the object, and which are merely parameters names and local variables that this method made up. Double-check me: if you look back at page , you’re not going to see any inst vars called “`numMiles`”, or “`galsBurned`”. Those were created in the spur of the moment, just for this method.

<a id="static-methods-and-static-inst-vars" name="static-methods-and-static-inst-vars"></a>

[^17]: The verb **to implement** means “to take a design and actually build it out.” It is a synonym for the verb **to code**.

#### “Static methods” and “static inst vars”

Now as I mentioned on p. , some “instance variables” are actually not *instance* variables at all, but rather class variables. For a class variable, all objects of that class (in the present example, all `Car` objects) would share the *same* value for the variable, rather than each object getting its own copy. This is rare, but it does happen.

Also, recall that in unusual cases a “method” might not be a method at all, but just a regular function that takes arguments and returns a value. With such a function you don’t call it ***on*** a particular object, but rather “just call it.” Again, this is the exception, not the norm.

These situations are similar in that both of them seek to associate something (a variable or a subroutine) with *the class as a whole*, rather than with individual instances. And that’s why the syntax for them is the same. In both cases, the way to make them happen in Java is the `static` keyword.

It’s actually hard to think of good examples of class variables (sometimes called “static instance variables,” an oxymoron that drives me nuts). But I’ll try. Suppose we want to keep track of the *number* of `Car`s that have been created. This is an integer, of course, but importantly we don’t want to make it an instance variable, since it’s a property of “cars in general,” not any particular car.

Additionally, we need to be able to access it, and so we’ll use a “static method” (a.k.a. a regular function, defined on the class) that will retrieve its value. Putting it all together, we get:

```
class Car {
    ...
    static int numCars;
    ...

    Car(String make, String model) {
        ...the rest of the constructor...
        Car.numCars++;
    }
    ...
    static int getNumCars() {
        return Car.numCars;
    }
}
```

By marking `numCars` static, we ensure that unlike `make`, `model`, and the rest, there’s only one `numCars` variable no matter how many `Car`s we instantiate. Note that the way to call the `getNumCars()` function is like this:

        int n = Car.getNumCars();               // Correct!

*not* like this:

        int n = johnsMercedes.getNumCars();     // NOPE

This is the exact opposite of the situation on p. , and it makes sense because we aren’t asking a specific car (like John’s Mercedes-Benz) how many cars exist. We’re just asking the universe that question. So to refer to a static variable, instead of `this` before the dot, we put the name of the class before the dot.

Also notice that we incremented `numCars` in our class constructor. This is so that as soon as each `Car` comes off the assembly line (no pun intended), we’ll automatically click the turnstile and count it towards our total.

<a id="objects-in-java" name="objects-in-java"></a>

## 3.4 Objects in Java

We’ve now coded a class from the ground up (the complete code listing is in Figure [3.3](#fig-carClassCodePreExceptions).) We did this so clients can instantiate objects of that type and do something with them. Let’s make a simple `main()` method to do just that.

You’d be surprised how many beginning programmers try to drive 23 miles like this:

```
public static void main(String args[]) {
        drive(23);    // WRONG!
    }
```

or this:

```
public static void main(String args[]) {
        Car.drive(23);    // equally WRONG!
    }
```

Yes you’ll get compiler errors, but those errors reflect a deeper and more fundamental misunderstanding. In OOP, you have to call a method *on an object*. Conceptually, nothing else makes sense. In real life you don’t “drive in general,” and you don’t ask “automobiles in general” to drive you places. Instead, you have to drive *a particular car* somewhere. Here’s how:

```
public static void main(String args[]) {
        Car minivan = new Car("Toyota","Sienna");
        minivan.drive(23);    // correct!
    }
```

The keyword “`new`” is utterly crucial here. In Java, *the only way to instantiate an object is to use `new`*. It causes a fresh object of the appropriate type to spring into existence, complete with memory to hold its instance variables. And the appropriate constructor is called, of course, to set that object up for prime time.

We got errors before because we didn’t even *have* a car to do anything with. There was no memory set aside, no constructor called to set up the object, nothing. We tried a shortcut, and that was madness. But now that we know how to instantiate objects, we can do so to several and create a whole new world, as in Figure [3.2](#fig-wholeNewWorld) on p. . All the code in that figure is legit, and shows that our `Car` class has uses.

<figure id="fig:wholeNewWorld">
<pre data-samepage="true" data-fontsize="\footnotesize" data-frame="single"><code>public static void main(String args[]) {
  
      // The archaic Davies family vehicles
      Car famCar = new Car(&quot;Honda&quot;,&quot;CR-V&quot;);
      famCar.setYear(2008);
      Car stephensLemon = new Car(&quot;Chevy&quot;,&quot;Malibu&quot;);
      famCar.setYear(2001);
  
      // Grammy lives in Colorado
      Car grammysCar = new Car(&quot;Lexus&quot;,&quot;ES&quot;);
      grammysCar.setYear(2025);
  
      // Caravan to Disneyworld!  (Grammy&#39;s meeting us there.)
      famCar.fillUp();
      famCar.drive(500);
      stephensLemon.fillUp();
      stephensLemon.drive(500);
      System.out.println(&quot;The Honda is &quot; + famCar.getTankPerc() + 
          &quot;% full, while the Chevy is &quot; +
          stephensLemon.getTankPerc() + &quot;% full.&quot;);
      grammysCar.drive(1899);  // a long way from Colorado
  }</code></pre>
<figcaption>A client <code>main()</code> program that uses the <code>Car</code> class.</figcaption>
</figure>

<a id="printing-an-object" name="printing-an-object"></a>

### 3.4.1 Printing an object

One last thing before we bring this chapter to a close. Suppose we’re debugging our program, and we want to print out the values of various variables to help us hunt down an error. Printing an `int` or other standard type is straightforward:

```
int numEnchiladas = 3;
  System.out.println("We'll eat " + numEnchiladas + " enchiladas.");
```

and will produce a message like “`We’ll eat 3 enchiladas.`” What happens, though, if we print out an *object*, like a `Car`? How can such a complex entity be reduced to a string of text?

Heck, let’s try it:

```
Car porsche = new Car("Porsche","Carrera");
    porsche.setYearsOld(2);
    System.out.println("My car is " + porsche + ".");
```

The output we get is:

       My car is Car@4aa298b7.

Whoa. The word “`Car`” is perhaps not surprising, but what’s the rest of that gunk?

It turns out that Java’s default way of rendering an object as a `String` is to concatenate the name of the class, an “at” sign, followed by *the memory address* in which it is stored. We’ll talk much more about memory in the next chapter. For now, just think of the memory address as a unique number[^18] that identifies the object, like an SSN.

<div class="samepage">

<a id="pg-toString" name="pg-toString"></a> The cool thing is, we can **override** this functionality at will, and change the way `Car`s will be printed. Check it out. Create a method in the `Car` class called `.toString()`. It must:

<div class="compactenum">

be called exactly “`.toString()`”.

take no argument.

return a `String`.

have the word `public` immediately before the return type. (We’ll talk a lot about what `public` means in future chapters. For now, it just has to be there.)

</div>

</div>

Here’s one:

```
public String toString() {
  return "a " + this.yearsOld + "-yr-old " + this.make + " " + this.model;
}
```

We’re assembling various aspects of the vehicle into a sensible, readable string. Now, when we run *the same code* as above, our output is this:

      My car is a 2-yr-old Porsche Carrera.

Notice that we didn’t explicitly ever call `.toString()`! Instead, we just used a `Car` object in a context in which a `String` was required, and Java faithfully called our method instead of the one that generated the memory address. Pretty cool.

This is actually our first foray into a really deep and powerful technique called “inheritance,” about which much more will come in later chapters. For now, just grasp the idea that Java lets us override its general behavior for specific kinds of objects, which gives us tremendous power and flexibility.

<figure id="fig:carClassCodePreExceptions">
<pre data-fontsize="\scriptsize" data-frame="single"><code>class Car {
    String make, model;
    int yearsOld, odo;
    double galsRemaining, sizeOfTank, gasMileage;
    static int numCars;

    Car(String make, String model) {
        this.make = make;
        this.model = model;
        this.yearsOld = 0;
        this.odo = 0;
        this.galsRemaining = 0;
        if (make.equals(&quot;Chevy&quot;) || make.equals(&quot;GM&quot;)) {
            this.sizeOfTank = 21;
        } else {
            this.sizeOfTank = 13;
        }
        if (make.equals(&quot;Chevy&quot;) &amp;&amp; model.equals(&quot;Malibu&quot;)) {
            this.gasMileage = 3;
        } else {
            this.gasMileage = 24;
        }
        Car.numCars++;
    }

    public String toString() {
      return &quot;a &quot; + this.yearsOld + &quot;-yr-old &quot; + this.make + &quot; &quot; + model;
    }

    String getMake() { return this.make; }
    String getModel() { return this.model; }
    int getYearsOld() { return this.yearsOld; }
    void setYearsOld(int x) { this.yearsOld = x; }

    static int getNumCars() { return Car.numCars; }

    void fillUp() {
        this.galsRemaining = this.sizeOfTank;
    }

    double getTankPerc() {
        double perc = this.galsRemaining / this.sizeOfTank * 100;
        return perc;
    }

    void drive(int numMiles) {
        double galsBurned = this.numMiles / this.gasMileage;
        this.galsRemaining -= galsBurned;
        this.odo += this.numMiles;
    }
}</code></pre>
<figcaption>A complete Java implementation of the <code>Car</code> class.</figcaption>
</figure>

<a id="ch-memoryMatters" name="ch-memoryMatters"></a>

[^18]: Yes, it is indeed a number, despite the fact that it has letters in it like ’`a`’ and ’`b`’. It’s printed here in **hexadecimal**, which is a base-16 number system instead of the base-10 system non-computer-science humans use.

