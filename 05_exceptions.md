# 5 Exceptions

Let’s go back and revisit our `.drive()` method from the `Car` example on p. . It looked like this:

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

The shrewd reader (and driver!) will realize that this method is a bit optimistic: when told to drive `numMiles`, it blindly does so, even if there’s not enough gas to get that far. We ought to guard against this kind of wishful thinking by *not permitting* a drive that’s outside our range. If told to drive 1000 miles when we only have enough gas to go 200, we’ll just say “no.” That’s way better than ending up with a negative gas tank!

The first step in implementing this kind of defensive coding is to figure out *when* to refuse to carry out orders. That’s not too hard in this case: our local `galsBurned` variable is exactly what we need: if it turns out to be higher than the gas remaining in the tank, we are officially in Nonsense Land. A simple `if` statement can take care of that.

<a id="bad-ways-of-handling-error-conditions" name="bad-ways-of-handling-error-conditions"></a>

## 5.1 Bad ways of handling error conditions

The second step is figuring out *what to do* when this occurs. Most people’s first instinct is to blare out a siren:

```
// Inadequate approach #1
class Car {
    ...
    void drive(int numMiles) {
        double galsBurned = numMiles / this.gasMileage;
        if (galsBurned > this.galsRemaining) {
            System.out.println("Not enough gas!!");
        }
        this.galsRemaining -= galsBurned;
        this.odo += numMiles;
    }
}
```

This is done in the hopes that someone will hear us and be alarmed. The problem is, this error will go to the console, where it may or may not ever be seen; and even if someone notices it, we’ve still already done the dirty deed. We have a `Car` object with an **illegal state**: a negative gas level.

Slightly better, but still not good enough, is to print the error and also refuse to carry out orders:

```
// Inadequate approach #2
class Car {
    ...
    void drive(int numMiles) {
        double galsBurned = numMiles / this.gasMileage;
        if (galsBurned > this.galsRemaining) {
            System.out.println("Not enough gas!!");
            return;                       //  <---  NOTICE THIS!
        }
        this.galsRemaining -= galsBurned;
        this.odo += numMiles;
    }
}
```

Now, in addition to printing the error, we also `return` from the method prematurely, instead of carrying out the nonsensical operation.

The problem with this approach is that *the client code is not alerted that anything went wrong.* We’ll see some actual client code in action in the next section, but for now just realize that whoever called `.drive(1000)` is none the wiser. The client merrily chugs along thinking that the thousand-mile drive was plain sailing, oblivious to the fact that no such drive actually occurred.

<a id="the-right-way-throwing-and-catching" name="the-right-way-throwing-and-catching"></a>

## 5.2 The right way: `throw`ing and `catch`ing

The right way to handle this is with Java’s `Exception` mechanism. We don’t return prematurely, as above; instead, *we don’t return at all.* Exceptions are Java’s way of allowing a method *not* to return, but rather to raise a big red flag to indicate that carrying out the method just flat didn’t work. It’s the only responsible thing to do.

Our first step is to “throw an exception” instead of returning. Here’s how:

```
// Correct approach (not finished yet)
class Car {
    ...
    void drive(int numMiles) {
        double galsBurned = numMiles / this.gasMileage;
        if (galsBurned > this.galsRemaining) {
            throw new Exception("Not enough gas!!");  //  NOTICE!
        }
        this.galsRemaining -= galsBurned;
        this.odo += numMiles;
    }
}
```

Operationally, throwing an exception has the same immediate effect as returning: the method instantly terminates and returns control back to the client code. The differences, as we’ll see in the next section, are that the client code is aware that something unusual happened, does not get a return value, and can take evasive action.

If you try to compile the above code, though, you get an error, which says:

```
error: unreported Exception; must be caught or declared to be thrown
```

It’s actually nice of Java to give this error, and here’s why. Inside our method, we’ve created a possibility that we won’t return at *all*, and will instead barf because of an insoluble problem. Java requires that if we do that, we ’fess up and declare that this is a possibility. That prevents unwitting programmers from blithely calling our method and not accounting for the fact that it might not even run to completion.

Fixing it is simple; we just change the first line of the function to:

```
void drive(int numMiles) throws Exception {
        ...
```

That first line now says: “you can call me on a `Car`, pass me an integer argument, and get no return value. *But* there’s a possibility that it won’t work, and you should be aware of that.” It’s only honest, and as we’ll see, it allows the code that uses `Car`s to properly deal with the problem.

<a id="calling-a-method-that-throws-exception" name="calling-a-method-that-throws-exception"></a>

## 5.3 Calling a method that `throws` `Exception`

The only remaining fly in our ointment (don’t worry; he’s easily swatted) is that when client code *calls* `.drive()`, it might not necessarily run to completion. In fact, if we compile the above main program, we’ll get the same kind of compile error that we did when we were midway through implementing the Exception-throwing stuff. It’ll say we’re being unconscionably remiss by refusing to deal with the error that might occur any time we tell one of our cars to drive.

The Java way to handle this is with a **try/catch block**. Essentially, this just builds a little scaffolding around our call to suspicious methods like `.drive()` so that if an exception is indeed “thrown” when we call it, we can “catch” it and do something sensible. Here’s what the code looks like:

<a id="originalExceptionExample" name="originalExceptionExample"></a>

```
public static void main(String args[]) {
        ...
        // Caravan to Disneyworld!  (Grammy's meeting us there.)
        minivan.fillUp();
        try {
            minivan.drive(500);
        } catch (Exception e) {
            System.out.println(e);
            System.exit(1);
        }
        ...
    }
```

Instead of simply calling `minivan.drive()` and throwing caution to the wind, we put that code in a **try block**. The code in a `try` block is executed normally, step-by-step, just like anywhere else in a Java program. But the `try` block has one or more (here just one) contingency plans connected to the bottom of it, which can handle any special (or “exceptional”) conditions. In this case, that call to drive the minivan 500 miles through traffic will either work in its entirety and have the desired effect, or it will abort in the middle of it and control will be immediately transferred to the relevant catch block below it. The flow continues in that **catch block**, in this case printing the message of the `Exception` and then terminating the program.

What to do in each exceptional situation depends on the situation itself. Sometimes, there are meaningful things one can do in response to an error: like if a network connection fails, the code can retry connecting; or if a checking account withdrawal fails, the system can cut over to the savings account and cover the amount from those funds instead. In our case, if our program tracked things like routes and desired destinations, a caught exception would indicate that we need to find a new, temporary destination other than the one we’re currently seeking: one that has gas so we can fill up.

Once all the method calls that are defined as “`throws Exception`” have been enclosed in try/catch blocks that at least nominally handle the errors, the code compiles again and it can hopefully run error-free.

<a id="different-kinds-of-exceptions" name="different-kinds-of-exceptions"></a>

## 5.4 Different kinds of exceptions

By the way, throughout this chapter I’ve been referring to “vanilla” exceptions. By that, I mean we’ve literally used the plain word “`Exception`” in all the code samples. Sometimes you’ll see code in the real world that refers to specific *kinds* of exceptions. Things like:

<div class="compactitem">

`FileNotFoundException`

`DivideByZeroException`

`ArrayIndexOutOfBoundsException`

`IOException`

`NullPointerException`

...

</div>

You can probably tell from the names that these entities represent certain specific kinds of error conditions: a misspelled filename, division by zero, falling off the end of an array, *etc.* Besides readability, one reason these are useful is that Java allows you to catch different kinds of errors in different catch blocks, so you can handle them differently. Figure [5.1](#fig-multipleExceptions) gives you the idea.

<figure id="fig:multipleExceptions">
<pre data-samepage="true" data-fontsize="\footnotesize" data-frame="single"><code>public static void main(String args[]) {
        ...
        minivan.fillUp();
        try {
            minivan.drive(500);
        } catch (OutOfGasException e1) {
            ...find nearest gas station...
        } catch (FlatTireException e2) {
            ...stop car and get out the jack...
        } catch (EarthquakeSwallowedTheCarException e3) {
            ...pray...
        } catch (Exception e4) {
            ...print an error and stop program...
        }
        ...
    }</code></pre>
<figcaption>Multiple catch blocks, to handle different kinds of errors.</figcaption>
</figure>

Important: only *one* catch block (at most) will get executed when this code runs. Depending on what specifically went wrong, it could trigger the code in the first, second, third, or fourth. (Or, if the `.drive()` was successful, none of them will be triggered, obviously.) This is convenient because your error-handling code can be organized.

Notice that the last of the four catch blocks in Figure [5.1](#fig-multipleExceptions) is for a “vanilla” exception. This is like a default catch-all (no pun intended): it will be triggered only if none of the specific three previously-mentioned errors occurred.

The way to throw a special type of exception is the same as throwing a vanilla one; you just “`throw new OutOfGasException()`” instead of “`throw new Exception()`”. To actually create your own special kind of exception, we’ll need the material from chapters [11](#ch-inheritance)-[12](#ch-inheritance2), so stay tuned.

<a id="stack-traces" name="stack-traces"></a>

## 5.5 Stack traces

One more thing before we leave this chapter on exceptions. It often proves useful to look at an `Exception`’s **stack trace**, which is accomplished by calling `.printStackTrace()` on the `Exception`, often in the `catch` block. For instance, suppose we change the original try/catch block (p. ) to this:

```
try {
            minivan.drive(500);
        } catch (Exception e) {
            e.printStackTrace();           <--- NOTICE THIS LINE
            System.exit(1);
        }
```

Now, what happens if there isn’t enough gas in the old minivan to drive 500 miles? Here’s what:

```
java.lang.Exception: Not enough gas!!
    at Car.drive(Car.java:37)
    at Car.main(Car.java:57)
```

At first, this output is an eyeful, and causes some students to look away in horror. But I’m going to encourage you to be brave and look again, and realize how much useful information is here. This output is called the exception’s **stack trace**, by which we mean a readout of *what the stack looked like at the moment the exception was thrown.*

Just as we saw in Chapter [4](#ch-memoryMatters), Java maintains a stack of frames, one for each method that’s in progress. Whenever a method returns, the top stack frame gets popped off the top; whenever a method is called, a new stack frame gets pushed on the top. At any point in time, the state of the running program is nicely captured by its stack.

One of the most helpful debugging tools you could imagine would be a precise readout of the exact line of every function the program is currently “in” at the instant the error occurred. And this is exactly what the stack trace is. The above output tells us:

<div class="compactenum">

The exception was thrown on line 37 of `Car.java`. This was in the `.drive()` method, which was called from...

...line 57 of `Car.java`. This was in the `main()` method.

</div>

In this case, there were only two active methods when the exception was encountered. Other cases are of course more complicated. Suppose your stack trace looked like this:

```
BattleException: Power not charged.
    at Hyperbeam.useAgainst(Hyperbeam.java:24)
    at Snorlax.attack(Snorlax.java:43)
    at Pokemon.takeTurn(Pokemon.java:181)
    at Simulator.battle(Simulator.java:215)
    at Simulator.main(Simulator.java:33)
```

Without even knowing anything about how this program works, you can tell a *ton* about the circumstances in which it crashed. Specifically:

<div class="compactenum">

An exception was thrown on line 24 of `Hyperbeam.java`. This was in the `.useAgainst()` method, which was called from...

...line 43 of `Snorlax.java`. This was in the `.attack()` method, which was called from...

...line 181 of `Pokemon.java`. This was in the `.takeTurn()` method, which was called from...

...line 215 of `Simulator.java`. This was in the `.battle()` method, which was called from...

...line 33 of `Simulator.java`. This was in the `main()` method.

</div>

This is usually your first line of defense when debugging: read the stack trace of the `Exception`, reconstruct exactly what was going on when the error occurred, and then set about figuring out why it was caused.

By the way, you can also print a stack trace from any place in your code, even if no error condition has arisen or exception is thrown. If you just type:

```
...
            new Exception().printStackTrace();
            ...
```

anywhere you please, then whenever that line of code is encountered, a stack trace like those above will be spewed to your screen. It’s often quite helpful when you’re scratching your head saying, “okay, I know something’s going wrong in this method... ...but how did I even *get* here?” The stack trace tells you exactly how.

Oh, I should also mention that these stack trace outputs are a Java thing. C++’s equivalent output for many of these kinds of error cases is simply this:

```
Segmentation fault (core dumped)
```

I think you’ll agree, that’s not nearly as helpful. $`\smiley`$

<a id="ch-classDiags" name="ch-classDiags"></a>

