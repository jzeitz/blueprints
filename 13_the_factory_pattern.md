# 13 The Factory pattern

Now that we’ve covered inheritance, we’re in a position to understand the next simple-yet-ubiquitous design pattern, called **Factory**. It’s a pretty easy one to grasp. Simply put, a factory is *a class whose purpose is to instantiate objects.*

Up to now, we’ve used the `new` operator directly in order to instantiate. If we want a new `Ballplayer` object, we `new` one up:

```
Ballplayer joe = new Ballplayer("Dimaggio","OF");
```

We’re now going to outsource this instantiation process to a special class called a `BallplayerFactory`. It’ll seem like unnecessary wiring at first, but there are advantages that come to light when the instantiation process is more complicated. Our new line of code will be this:

```
Ballplayer joe =
      BallplayerFactory.instance().create("Dimaggio","OF");
```

The sharp-eyed reader will see the `.instance()` and wonder if this is using the **Singleton** pattern. The answer is yes! In fact, *factories are nearly always singletons.* This is simply because although our baseball simulator will create lots of `Ballplayer`s, it will only need one `BallplayerFactory`.[^44]

Patterns interleave and play off one another all the time. Here, we have a factory class that uses the classic Singleton pattern:

```
class BallplayerFactory {

    private static BallplayerFactory theInstance;
    
    public static synchronized BallplayerFactory instance() {
        if (BallplayerFactory.theInstance == null) {
            BallplayerFactory.theInstance = new BallplayerFactory();
        }
        return BallplayerFactory.theInstance;
    }

    private BallplayerFactory() {
    }

    public Ballplayer create(String name, String position) {
        return new Ballplayer(name, position);
    }
}
```

Badda-boom.

Now I know what you’re thinking. You’re thinking “wow, that’s a whole lot of code to do nothing but “`new` up a `Ballplayer`,” which we were doing before with one line of code and a lot less work. What’s the point of all this?”

The answer is that oftentimes *the code which needs to instantiate an object isn’t aware of what specific subtype of object it needs.* Read that sentence again and let it sink in. This type of decoupling – one part of the code that directs objects to do things without being aware of subclasses, and a different part of the code that implements subtype-specific behavior – is one of the important benefits a properly-designed object-oriented program can bring.

<a id="top-down-inheritance-and-the-factory-pattern" name="top-down-inheritance-and-the-factory-pattern"></a>

[^44]: As with all design patterns, you should use standard nomenclature. If the word “factory” seems clunky or contrived to you, I get it, but accept it as part of the OOP culture and use it. Don’t try to come up with your own synonym of “factory” (like “creator” or “instantiator”) and use that instead, since you’ll just confuse your fellow programmers. The word “factory,” like the word “singleton,” is baked into the software development community’s consciousness, and thus serves as an excellent terse-yet-precise communication of purpose.

## 13.1 Top-down inheritance and the Factory pattern

This is in fact the launch point of top-down inheritance. We’ve seen that with top-down inheritance, the client code can treat all specific subtypes (like `Cow`, `Duck`, *etc.*) in exactly the same way – in fact, it doesn’t even have to be aware that there *are* any subtypes. To the client code, all that exists are `Animal`s, and those objects can be directed to move, make noise, or anything else.

That was all great, but one thing we didn’t address was “how do those objects come into existence in the first place?” Somewhere the specific subtype *has* to be mentioned in the code, or else there’s no way to “`new`” it. How can we be blissfully ignorant of the subtypes if we’re the one who has to instantiate them?

The answer is the Factory pattern. With it, we turn over control of the actual instantiation to the factory class, rather than burdening the client code with it.

Suppose that our simulator is more sophisticated than the original toy example from Chapter [4](#ch-memoryMatters). Different positions have different kinds of stats: pitchers (with “`koDominance`”) are completely different than position players (who have `numHits` and `numAtBats` instead). It might make sense to use an inheritance hierarchy here with subclasses of `Ballplayer`, as shown in Figure [13.1](#ballplayerInheritance).

<figure id="ballplayerInheritance">
<pre data-fontsize="\scriptsize" data-samepage="true" data-frame="single"><code>class Ballplayer {
    protected String name;
    private int uni;
    private int salary;
    private String handedness;  //  &quot;L&quot; or &quot;R&quot;

    public abstract double estimatedMarketValue();
}

class Pitcher extends Ballplayer {
    private double koDominance;
    private int numKos;

    public Pitcher(String name) { this.name = name; }
    public double estimatedMarketValue() {
        return this.koDominance * 20000000;
    }
}

class PositionPlayer extends Ballplayer {
    private String position;
    private int numHits;
    private int numAtBats;

    public PositionPlayer(String name, String pos) {
        this.name = name;
        this.position = pos;
    }
    public double estimatedMarketValue() {
        return this.numHits * 100000 - this.numAtBats * 1000;
    }
}</code></pre>
<figcaption>A small inheritance hierarchy for baseball players.</figcaption>
</figure>

Our factory can now instantiate *the right kind* of `Ballplayer` when it is asked to:

```
class BallplayerFactory {
    ...

    public Ballplayer create(String name, String position) {
        if (position.equals("P")) {
            return new Pitcher(name);
        } else {
            return new PositionPlayer(name, position);
        }
    }
}
```

Depending on the position (“`P`” for pitcher, “`OF`” for outfielder, *etc.*) the factory instantiates the proper subtype of `Ballplayer` and returns it. The client code doesn’t need to know anything about those subtypes. Notice that the return value of `.create()` is the general type `Ballplayer`, not any of the specific types. If we later add additional subclasses, only the factory class has to be updated, not the code that (unknowingly) uses them.

<a id="random-type-generation" name="random-type-generation"></a>

## 13.2 Random type generation

In games and simulations, it’s common to instantiate objects according to some random pattern, rather than specifying each type of object deterministically.

Imagine a fantasy-genre videogame in which the player acts as a swordsman or Valkyrie and wanders through dungeon levels looking for monsters to slay. We might have a `MonsterFactory` class to generate monsters as they are encountered. Maybe on the first (and easiest) level of the game, half of the monsters we create are `Goblin`s and the other half are `TempleGuard`s. And both of these have “easy” statistics – *i.e.*, low values for `hitPoints`, `armorClass`, and `speed`. When the player gets to level two, however, not only will the stats of these basic creatures get buffed, but now an occasional `Vampire` will enter the mix.

<figure id="fig-monsterFactory">
  <a id="fig-monsterFactory" name="fig-monsterFactory"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/monsterFactory.svg" alt="The factory pattern in a randomly-generated setting." width="800" /></p>
  <figcaption><strong>Figure 1: </strong>The factory pattern in a randomly-generated setting.</figcaption>
</figure>
<p>&nbsp;</p>

The Factory pattern makes this easy. All we need to do is encapsulate the functionality for creating monsters into the `.create()` method, as shown in Figure [13.3](#fig-monsterFactoryCode). Then, whenever our program needs to create a new bad guy, this line of code suffices:

```
Monster newMonster = MonsterFactory.instance().create();
```

When the player completes a level and is ready for the next challenge, our client code simply calls:

```
int currLevel = MonsterFactory.instance().getLevel();
  MonsterFactory.instance().setLevel(currLevel + 1);
```

and away we go.

<figure id="fig:monsterFactoryCode">
<pre data-fontsize="\footnotesize" data-samepage="true" data-frame="single"><code>class MonsterFactory {
    private int level;
    private java.util.Random rng;
    
    ...singleton stuff...

    Monster create() {
        Monster m = null;
        switch (this.level) {
            case 1:
                double randomNumber = rng.nextDouble();
                if (randomNumber &lt; .5) {
                    m = new Goblin();
                } else {
                    m = new TempleGuard();
                }
                m.setHitPoints(rng.nextInt(8));
                m.setArmorClass(rng.nextInt(8));
                m.setSpeed(rng.nextInt(5));
                break;
            case 2:
                double randomNumber = rng.nextDouble();
                if (randomNumber &lt; .4) {
                    m = new Goblin();
                } else if (randomNumber &lt; .8) {
                    m = new TempleGuard();
                } else {
                    m = new Vampire();
                }
                m.setHitPoints(rng.nextInt(8) + 5);
                m.setArmorClass(rng.nextInt(8) + 4);
                m.setSpeed(rng.nextInt(10));
                break;
        }
        return m;
    }
}</code></pre>
<figcaption>A factory to generate baddies randomly, based on the game’s level. (Recall the <code>java.util.Random</code> class from Section <a href="#Random">[Random]</a> on p. .)</figcaption>
</figure>

Hopefully you’re getting the gist, here: if the instantiation process for an object is a bit complex, it makes sense to separate it into its own class. This way, you don’t have to duplicate the logic in separate places, and you don’t have to clutter your client code with a giant `switch` or `if-else` construct right in the middle of instantiating and using an object.

<a id="team-software-development" name="team-software-development"></a>

