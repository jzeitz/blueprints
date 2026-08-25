# 7 The Singleton pattern

“Singleton” always sounded to me like the name of some small American town, maybe one where nobody ever gets married. But it’s actually the name of our first (and easiest) *design pattern*, and the subject of this chapter.

<a id="design-pattern" name="design-pattern"></a>

## 7.1 Design pattern

You know how when you sit down to write some code, there are times when you think, “wait, I’ve written this before”? Programmer’s déjà vu is commonplace, especially because certain tips and tricks end up working in a lot of different settings. For example, we’ve all seen how to go through an array and add up all its elements, or find its maximum value, or check whether it contains a particular item. You might think of these as “programming patterns.” They’re bite-sized, go-to solutions that can handle a myriad of common little programming scenarios.

It turns out that the same is true of design. Certain motifs in how classes collaborate with each other crop up again and again in different settings. They’re important enough that they’ve been identified, described, and named.

The people who first promoted the idea of **design patterns** were Erich Gamma, John Vlissides, Ralph Johnson, and Richard Helm, who were thereafter nicknamed “The Gang of Four.” (You’ll hear many references in the software development industry to a “Gang of Four design pattern,” sometimes abbreviated “GoF design pattern.” This means one of the 21 named patterns that appeared in their hugely influential 1994 book *Design Patterns: Elements of Reusable Object-Oriented Software*. It’s a book highly worth obtaining and reading.)

One thing that’s great about this is that just by mentioning one of these agreed-upon pattern names – like “Observer,” “Iterator,” or “Strategy” – every developer worth their salt will instantly conjure up in their mind the mechanics of that particular pattern, and know immediately what kind of problem it’s intended to solve. It saves a lot of words trying to describe an idea you know your fellow developer has seen before, if only you could get them to realize what you’re talking about.

In this brief chapter, we’ll cover the simplest GoF pattern of all: the **Singleton** pattern.

<a id="the-singleton-pattern-1" name="the-singleton-pattern-1"></a>

## 7.2 The Singleton pattern

The Singleton pattern is so simple it almost doesn’t even deserve to be called a pattern. But it is. And it’s easy to figure out when it applies to your situation: **a Singleton is used when you have a class for which you only ever want to instantiate one object.**

If you think about it, this kind of situation is pretty rare. Clearly any relevant program is going to need to instantiate lots of different `Car` objects, or `Ballplayer`s, or `Professor`s. There are occasions, though, when your class isn’t so much a category as it is a special, one-of-a-kind object. Here are some examples:

- Part of your operating system may have a `PrinterManager` class that controls sending documents to various printers. The code will create many `Printer` objects, and many `Document`s, but only one `PrinterManager` which runs traffic control and routes print jobs to available printers.

- Your website that collects information about classic rock ’n’ roll albums may have a `Database` class that represents the underlying data storage. You might get multiple `Connection`s to it and instantiate multiple `Query` objects to search it, but there’s just one `Database` as a point of contact.

- Most programs have some way of configuring them, usually by tweaking the values of various configuration variables. Your program could have a `Config­uration` class from which the other software components can fetch the values of the settings as needed. There needs to be only *one* `Configuration` object, since they will all share access to a common set of settings.

The Singleton pattern does two things: (1) it ensures that only one instantiation is possible, and (2) it provides a global point of access to that one object, so that the rest of the code can get to it.

<a id="implementation" name="implementation"></a>

## 7.3 Implementation

Figure [7.1](#fig-singletonCode) (p. ) shows what a properly-coded Singleton pattern looks like. It uses the `Configuration` example from above. Let’s go through each part carefully.

<figure id="fig:singletonCode">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>class Configuration {
    private static Configuration theInstance;
    
    public static synchronized Configuration instance() {
        if (Configuration.theInstance == null) {
            Configuration.theInstance = new Configuration(...);
        }
        return Configuration.theInstance;
    }

    private Configuration(...) {
        ...
    }

    // The actual methods of the object. For Configuration, this
    //   might include something like:
    public String getParamSetting(String param) {
        ...
    }
}</code></pre>
<figcaption>A properly-coded Singleton pattern.</figcaption>
</figure>

Let’s go through each part carefully. First, we have a *`static`* variable called “`theInstance`”. Recall that `static` here means “goes with the class as a whole, rather than with each individual object.” The reason for this is *the class itself will be holding on to its one-and-only instantiated object.* This is one of the few places we’ll be using `static` stuff in this book, because we need to. If `theInstance` were *not* `static`, then the only way to get a hold of `theInstance` would be to have an instance of `Configuration` in the first place...which would defeat the purpose of the pattern.

Note that `theInstance` is also marked `private`. This is partially because of our rule “all inst vars should always be private, period,” but also because making this variable accessible outside the class would make the whole pattern collapse. Parts of the code that needed access to the `Configuration` singleton instance would try to grab `theInstance` and use it, but it might not have even been set to anything yet!

Next, we have the `instance()` method. This method is also `static`, so that it can be called on the *class* rather than on an object. And what does it return? A `Configuration` object...or perhaps I should say, *the* `Configuration` object since there’s only ever going to be one.

Unlike `theInstance`, `instance()` is public. (Package-level visibility may also be an appropriate choice, depending on how wide your intended users of this Singleton are.) This is part of the public interface of the class, designed to be called by code external to the class.

The other word on the declaration line – `synchronized` – is probably foreign to you. Its purpose is beyond the scope of this chapter. Very briefly, “`synchronized`” prevents two different **threads** of execution from entering the `.instance()` method at the same time. A **multithreaded program** is one that executes more than one flow of control simultaneously, each with its own stack. It turns out that if more than one thread was inside this method at the same time, we might accidentally instantiate *two* (or more) `Configuration` objects. For our single-threaded programs this isn’t an issue, but it’s good practice to get in the habit of making your Singleton `instance()` methods synchronized.

Now let’s dive in to the code for `instance()`. It’s very simple, as you’ll see: all it does is say “if this is the first time anyone’s ever called me, go ahead and instantiate an instance of me, and remember it (in the `theInstance` class variable). Then, return the one-and-only instance of me to the caller, to use to their heart’s content.”

This is called **lazy instantiation**: the only thing that will trigger the one-and-only `Configuration` object being instantiated is the first time anybody calls `Configuration.instance()`. If nobody ever does call it, then there won’t ever be even one instance of this class created. But assuming someone does, a new `Configuration` object will be instantiated *this time only*. From that point on, all the subsequent times `Configuration.instance()` is called, that same object will be returned.

Then we have the constructor. It can do anything that any constructor can do, which varies widely depending on what kind of class this is. (For the `Configuration` example, perhaps it looks at the filesystem for a `.config` file, and if it exists, loads it and remembers all its contents in instance variables.) The important point to emphasize here is that *the constructor must be `private`*). That’s because if it weren’t private, any old schmo could just write “`new Configuration()`” and get a *second* instance of the class, which is precisely what we want to avoid. Making the constructor `private` means nobody is allowed to instantiate a `Configuration` object...except for the `Configuration` class itself, which we saw in the `instance()` method.

<a id="using-the-singleton" name="using-the-singleton"></a>

## 7.4 Using the Singleton

This pattern allows any other part of the code base to do things like:

```
String bg = Configuration.instance().getParamSetting("bgColor");
```

Whenever we call “`Configuration.instance()`” we will get back a\
`Configuration` object. (Whether we realize it or not, it’s the only such object that will ever exist.) There’s no need to use use the word `new`; we just say “`Configuration.instance()`” every time we need it.

Other than this scaffolding, the rest of your Singleton class can do anything it wants. It will almost certainly have other (non-static) instance variables, and other methods to carry out its evil deeds. The “Singleton part” is just the `instance()` and `theInstance` members, together with the private constructor.

Singleton is often used in conjunction with the Factory pattern, by the way, which we will look at in a future chapter.

That’s it. Told you it was easy! $`\smiley`$

<a id="java-odds-n-ends" name="java-odds-n-ends"></a>

