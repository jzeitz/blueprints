# 14 Team software development

At some point in your career (perhaps now), you will begin to work on projects that are too big for any one person to complete in an acceptable amount of time. The solution, of course, is to work on a **team** with other software developers. Working on a team brings up a host of other issues, some technical and some social.

<a id="looking-deeper-into-git" name="looking-deeper-into-git"></a>

## 14.1 Looking deeper into `git`

Waaaay back in (p. ) I briefly introduced the `git` version control system. Hopefully you’ve been using it all along to do the simple process of “committing” code to your repo in individual snapshots. This is a habit you’ll want to continue to ingrain in your cerebral cortex. Commits are the building blocks of any version control system, including `git`; without them, you don’t have anything to work with.

Now it’s time to learn a little more about `git`, and especially how it works in a team environment.

Figure [14.1](#fig-filbertGit) shows the environment you’ve been using so far: a single developer, with a single **repo**. I use the term **workspace** to mean “the directory (and possibly subdirectories) in which the developer’s files actually exist.” In Figure [14.1](#fig-filbertGit), the developer is Filbert. His workspace is shown as a yellow oval, which matches the ovals from way back in Figure [1.1](#fig-tree) (p. ) that represented ordinary Linux directories. This yellow oval contains the “bleeding edge” of what Filbert is working on: as soon as he saves any file from `vim`, the file in that directory is instantly updated based on what he just typed, warts and all.

<figure id="fig-filbertGit">
  <a id="fig-filbertGit" name="fig-filbertGit"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/filbertGit.svg" alt="A single developer’s repo and workspace." width="320" /></p>
  <figcaption><strong>Figure 14.1: </strong>A single developer’s repo and workspace.</figcaption>
</figure>
<p>&nbsp;</p>

Filbert’s personal git repo is shown as a green box. At this point, you should view a repo as a sort of “mysterious” thing that somehow maintains a record of all the previous changes to all the project’s files, yet in a way you don’t need to understand. Using `git` commands from the command line is the only way we will inspect and command it.[^45]

Also shown is a purple diamond called the **staging area**. Normally you don’t think too hard about the purple diamond explicitly, but it is there, and the command “`git status`” will only fully make sense if you recognize its use. Essentially, the staging area is for changes that the developer is “about to commit” (or “fixin’ to commit,” as they sometimes say in the South) but hasn’t actually pulled the trigger on yet. When you execute the two commands “`git add` filename” and “`git commit -m "My commit message"`”, back to back, the `add` puts a snapshot of the change to the staging area, and `commit` actually records it in the repo. (If you’re in the habit of using “`git commit -a`” to commit your files, it effectively does both the add and the commit all in one step.)

<a id="commitPitfall" name="commitPitfall"></a> Beware a common pitfall with “`git commit -a`”, though: it only commits changes to *existing* files, not *new* files. If you create a brand new `.java` file in your workspace, representing a new class, you must explicitly “`git add`” it to your repo before committing it. I can’t tell you how many times one of my colleagues (or myself \*shame\*) has broken a build by committing all of their changes *except* for the new files.

Anyway, just to repeat the basic instructions for reproducing Figure [14.1](#fig-filbertGit):

<div class="compactenum">

The command “`mkdir someDirName`” creates the workspace, under whatever directory you’re currently in (which can be seen via “`pwd`”).

The command “`cd someDirectoryName`” actually goes into that directory (remember that `mkdir` alone does *not* change your current directory).

The command “`git init .`” creates the green box and the purple diamond.

You use “`vim`” to create files like `Hairball.java` and `Cat.java` directly in your workspace (blue rectangles).

When you want to snapshot the current version of one of your files, in anticipation of doing a commit, you type “`git add nameOfFile`”. This adds the current contents to the purple diamond. You can now proceed editing further, or go straight to the commit.

To actually commit, type “`git commit -m "My message"`”.[^46]

</div>

<a id="understanding-git-status" name="understanding-git-status"></a>

[^45]: If you’re curious, it is maintained in a hidden directory called “`.git`” – note the initial dot – inside the top-level directory of your workspace. If you `cd` in there, you’ll see all kinds of crazy stuff under the hood. Do *not* modify any of it, or you’ll probably break your repo and lose all its contents!

[^46]: Or, in place of steps 5 *and* 6, you can do the shortcut operation “`git commit -a -m "message"`”, but only *if* all the files you’re changing were already explicitly “`git add`”ed at some point.

## 14.2 Understanding `git status`

Two extremely common commands for inspecting your workspace are “`git status`” and “`git log`”. Let’s look at each in turn.

The `git status` command tells you the current state of your workspace as compared with your repo. The output will look like this:

```
$ git status
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
    modified:   Cat.java

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
    modified:   Cat.java

Untracked files:
  (use "git add <file>..." to include in what will be committed)
    Cat.class
    Hairball.class
    Hairball.java
```

Several things of interest here:

- The “`On branch main`” means you’re on the normal, default code “trunk.” Later in your career, you’ll discover that you sometimes want to create **branch**es, which are independently developed sequences of changes for some specific purpose. They are normally brought back together and merged into the trunk at a later time.

- The output lists `Cat.java` as a “change to be committed.” This means that an updated version of `Cat.java` is *in your purple diamond.* (Refer back to Figure [14.1](#fig-filbertGit).) If we were to follow up this command with a “`git commit`”, that version of `Cat.java` would be committed to the repo for posterity.

- Somewhat weirdly, the output shows `Cat.java` as being in the “changes *not* staged for commit” section as well! What the heck is going on here – is `Cat.java` going to be committed, or not?

  The answer to that question is “both.” When a file shows up in both lists, it means there have been several *different* changes to it, only *some* of which were present the last time a “`git add`” was performed, and which are therefore in the purple diamond. Other changes to this same file were made *after* the “`git add`”, and so they are in the yellow oval only. In a moment, I’ll teach you how to find out which changes are in which category. For now, just grasp the fact that the same file can be in both sections of the “`git status`” output.

- The “untracked” files are the files in your workspace that `git` doesn’t yet know about. Looking at this list is a good way to avoid making the “oops I did a `git commit -a` but forgot to add my new files” problem I mentioned earlier (p. ). In this case, `Hairball.java` is potentially such a file, and this message reminds us that we may want to “`git add`” it. If we don’t, our next commit will *only* have the (first set of) `Cat` changes, not the `Hairball` changes.

- The other entries under “untracked” are compiled `.class` files, not `.java` source files. **Normally, we *want* those to be untracked**, and so it’s actually good that they’re not set up as part of the commit. Some developers, however (myself included) find this message annoying. The way to fix it is to create a (hidden) file in your project directory called “`.gitignore`”. *All files whose names match something in the “`.gitignore`” file will be ignored entirely by `git`*, and hence not be mentioned in a cries-wolf warning message.

  <div class="samepage">

  Here’s an example `.gitignore` file, which you can edit like any other file in `vim`:

  ```
  .gitignore
  *.class
  ```

  </div>

  There are two lines. The first is a bit of a mind-blower: it’s the name of the `.gitignore` file itself! By including the line “`.gitignore`” in our `.gitignore`, we’re telling `git` to not do version control on `.gitignore` itself. (Without that, we’ll feel like we’re stuck in a Monty Python skit where we create a `.gitignore` to avoid annoying warning messages, only for the `.gitignore` file itself to cause another annoying warning message.)

  The second line says “also please ignore any file that ends with `.class`”. Now, we know that anything that shows up in the “untracked files” section of `git status` really is something to think hard about.

- Finally, notice the helpful comments that “`git status`” provides: they’re great for telling you exactly how to change things if necessary. For instance:

  - If we decide we don’t want to check in that first set of `Cat.java` changes after all, we run the command “`git restore --staged Cat.java`” to remove it from the purple diamond.

  - If we want *all* our changes in `Cat.java` to be committed (the old pre-`-git-add` ones and the newer ones), we do “`git add Cat.java`” which will update the purple diamond’s copy to match the workspace.

  - If we decide to actually ditch the `Cat.java` changes entirely, the command is “`git restore Cat.java`” to discard them. <a id="gitRestore" name="gitRestore"></a>

<a id="understanding-git-log" name="understanding-git-log"></a>

## 14.3 Understanding `git log`

While `git status` is a detailed look at the present, “`git log`” is a detailed look at the *past*. With it, we can see the time, author, and description of every change that’s been made during our whole project.

I personally find the default `git log` output pretty wordy. It uses multiple lines per commit, which to me is TMI and fills up my screen too quickly:

<a id="gitLogOutput" name="gitLogOutput"></a>

```
$ git log
commit 928ab4924f1c5ddd3b9e2a1c7b507b1b60cf745d
Author: Betty Lou <bettylou@umw.edu>
Date:   2025-11-03

    Fix NPE bug caused by multiple hairballs.

commit 7813b199f40051df14b23a418bce37ccb51a986d
Author: Filbert <filbert@umw.edu>
Date:   2025-11-02

    Add support for multiple, simultaneous hairballs.

commit bdb0fa3071a220bfaccb0d687046e73873a6381d
Author: Betty Lou <bettylou@umw.edu>
Date:   2025-10-21

    Make most setters private.

commit e4471910b8d27c819e4e0df39804ab607cd16c5c
Author: Jezebel <jezebel@umw.edu>
Date:   2025-10-15

    Add Cat.java, Hairball.java.
```

Notice that the entries are in reverse-chronological order (most recent at the top), which is what you want to get used to. Each five-line section represents one commit. The big hairy numbers immediately after the word `commit` are called the commit’s **hash**. That just means that every commit has a unique number, randomly/automatically generated by `git`, so that you can unambiguously refer to it. (More on why to do this in a moment.)

The `Author` and `Date` elements are self-explanatory, and the rest of the text is the actual message that the developer typed when doing the `git commit`.

It turns out that `git` provides a great deal of fine-grained control over what this output looks like. (Right away, that tells you that people look at git logs a *lot* and need them to be just the right format to quickly cull maximum information from them.) I like mine to be all on one line, and in color. To do this, I execute the line:

```
$ git config format.pretty "(%h) %Cblue%an%Creset: %Cgreen%s %Creset(%ad)"
```

which looks bizarre, but there’s a method to its madness. Each one of these control characters (starting with a “`%`”) specifies a certain piece of information or formatting. The result, when I type `git log` is this:

```
$ git log
(928ab49) \textcolor{blue}{Betty Lou}: \textcolor{darkgreen}{Fix NPE caused by multiple hairballs.} (2025-11-03)
(7813b19) \textcolor{blue}{Filbert}: \textcolor{darkgreen}{Add support for simultaneous hairballs.} (2025-11-02)
(bdb0fa3) \textcolor{blue}{Betty Lou}: \textcolor{darkgreen}{Make most setters private.} (2025-10-21)
(e447191) \textcolor{blue}{Jezebel}: \textcolor{darkgreen}{Add Cat.java, Hairball.java.} (2025-10-15)
```

Easier on the eyes, IMO. Run the command “`man git config`” to see all the options. Btw, you may be wondering what good it does to only list the first few characters of the commit hash. It turns out that for most commands that use it, you only have to type the first few characters anyway (just enough to guarantee uniqueness) and the short version is waaaay easier to look at.

<a id="comparing-versions" name="comparing-versions"></a>

## 14.4 Comparing versions

A very common operation for a developer is to compare two versions (of the code base, or of a single file) to see what changed between them. Colloquially, comparing two versions of something is called “**doing a diff**,” named after the Linux “`diff`” command. Here’s my favorite way of comparing versions.

<a id="the-vimdiff-comparison-tool" name="the-vimdiff-comparison-tool"></a>

### 14.4.1 The `vimdiff` comparison tool

First, make these changes to your `git` profile[^47]:

```
$ git config --global merge.tool vimdiff
$ git config --global diff.tool vimdiff
$ git config --global difftool.prompt false
```

This tells `git` to use the “`vimdiff`” tool to do side-by-side comparisons. Then, “`git difftool`” is your principal way of bringing up a comparison. When you run it, you will get a somewhat strange-looking window that seems to be running *two* copies of `vim`: one on the left and one on the right. All your `vim` positioning commands – `h`, `j`, `k`, `l`, the arrow keys, `CTRL-U` and `CTRL-D`, even search with “`/`” – move the cursor around just as in normal `vim`. As you scroll up or down, both panes will scroll together. The changes from one version to another will appear in color so you can easily see what’s changed between them. (Note that if there are long sequences of lines that were unchanged, sometimes `vimdiff` “folds them up” so that it’s easier to skip over them.)

<figure id="fig-catDiff">
  <a id="fig-catDiff" name="fig-catDiff"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/catDiff.png" alt="Using “git difftool” when configured with “vimdiff”." width="840" /></p>
  <figcaption><strong>Figure 14.2: </strong>Using “<code>git difftool</code>” when configured with
“<code>vimdiff</code>”.</figcaption>
</figure>
<p>&nbsp;</p>

Figure [14.2](#fig-catDiff) shows what `vimdiff` looks like when you run it. Its vertically-split pane shows two versions of the same file, with the differences between the two in various colors. It is plain from the figure that the differences between the two `Cat.java` versions are:

<div class="compactenum">

The JavaDoc class comment (see Chapter [18](#ch-api)) has an extra phrase.

A new “`breed`” inst var has been added.

A bug has been fixed by changing the “`args[1]`” in the `for` loop to “`args[0]`”.

</div>

Super cool, and easy to see at a glance. Learn to use this often in your debugging and other code base investigations.

Don’t attempt to use `vimdiff` to *edit* your file, though. If you’re comparing two versions of a file and find a mistake, quit out of `vimdiff` and enter plain-ol’ `vim` to fix it. (Incidentally, to quit `vimdiff` you have to enter “`:q`” *twice*, once for each of the panes. Sometimes it’s quicker to use the “`:qa`” (for “quit all”) sequence instead.)

<a id="specifying-the-versions-to-compare" name="specifying-the-versions-to-compare"></a>

[^47]: By the way, any time you want to see *all* of your `git` configuration settings, you can do so with the command “`git config -e --global`”. It will bring up all your settings in a text file for you to browse in `vim`. You can even edit this file directly to make changes to settings, although be very careful not to mistype anything. Stuff can go haywire if you do!

### 14.4.2 Specifying the versions to compare

Okay. So that’s how `vimdiff` (which is triggered from `git difftool`) works in general. Now, how do you specify what versions of the files you want to compare?

If you just type the command with no other arguments:

```
$ git difftool
```

you’ll be comparing *your workspace* (yellow oval) against *your staging area* (purple diamond). This shows you the things that you have changed *since your last `git add`*. This is useful when asking, “I’m about to do a commit...have I forgotten anything I meant to include?”

If you add the “`--staged`” argument:

```
$ git difftool --staged
```

you’ll be comparing *your staging area* (purple diamond) with the *repo* (green box). This is useful when asking, “if I do a commit right now, exactly what changes will be recorded?”

Finally, to compare *any two versions*, include the first few letters of the commit hash of each. For instance, this command:

```
$ git difftool bdb0fa3 7813b19
```

will examine the changes Filbert made when he added multi-hairball support. (Refer to the commit hashes in the `git log` output, p. .) The first hash identifies the commit Filbert was working with when he began making changes (*i.e.*, the one he started with), and the second is the hash of the commit he himself made (the one he ended with). This process gives us fine-grained resolution in examining the past and identifying errors.

<a id="going-back-in-time" name="going-back-in-time"></a>

## 14.5 Going back in time

One of the big value-adds of using a sophisticated version-control system like `git` is the ability to “go back in time.” This actually involves two superpowers: (1) to see the contents of previous versions of your code base, and (2) to permanently revert to those old contents (undoing recent commits). We’ll cover each one.

<a id="looking-at-old-versions" name="looking-at-old-versions"></a>

### 14.5.1 Looking at old versions

There are a couple of ways to do this, but let me show you just the most straightforward one. First, before you can look at a past version of your repo, *make sure your workspace is clean.* The easiest way to do that is simply to commit your current changes (although using the “`git stash`” command mentioned in the footnote on p.  is an alternative). If you want to go back in time right now, then first go commit your changes, and make sure that `git status` reports “`working tree clean`” before coming back here.

<div class="center">

*\*author waits while reader commits his/her changes\**

</div>

Okay, now that your workspace is clean, run a `git log`. Each entry shows a commit you’ve made in the past (with a helpful comment). Your job now is to figure out which version of your past you want to (temporarily) return to. Don’t worry, this process is non-destructive! You will absolutely be able to return to the present any time you want to.

Once you’ve figured out which old version you want to explore, make a note of the first few characters of its commit hash. Then, type “`git checkout`” followed by those characters, and press Enter. For instance, if I wanted to revisit life as it existed when Betty Lou made her “`Make most setters private`” commit (see p. ), I would type:

```
$ git checkout bdb0f
```

Typing four or five characters of the hash is almost always enough. (If it’s not, `git` will warn you to type more.)

All right: go for it.

<div class="center">

*\*reader time travels\**

</div>

Congratulations, you have now time-traveled to the past. As a bonus, you will encounter arguably the funniest command-line message I’ve ever seen:

```
You are in a 'detached HEAD' state.
```

Lol! Talk about scaring somebody away from command-line tools! Detached heads are normally only good for zombies.

Anyway, you may now explore the previous version of your world. Do an “`ls`” command, browse files with `vim`, make copies of anything you’d like, and so forth. You will see that the state of your workspace is exactly how it was at that point in the past. If you do a `git log` right now, you’ll see that everything that occurred after the point in the past you teleported back to is now missing from the list.

When you’re done reminiscing, and want to return to the present, simply type:

```
$ git checkout main
```

and you’ll be back in the present day.[^48]

<a id="reverting-to-old-versions" name="reverting-to-old-versions"></a>

[^48]: Older versions of `git` called the main branch “`master`” instead of “`main`.” If you try the above command and it doesn’t work, don’t panic: try “`git checkout master`” instead.

### 14.5.2 Reverting to old versions

Everybody makes mistakes. And sometimes you want to do more than just look at the older versions of your files – you actually want to revert back to them permanently. You may realize that something you tried (“it seemed like a good idea at the time!”) actually isn’t working out, and you want to go back to the way things were and pursue a different path.

The good news: `git` is made for this. The neutral news: there’s more than one way to do it, so you do have to think.

No matter which way you do it, the first step is to clean your workspace – make sure all your current changes are committed. This may seem counterintuitive, since after all you’re abandoning your current efforts, right? Why commit them? Just trust me. This reverting operation is non-destructive, in the sense that if you change your mind again later, you can always come *back* to the future and resume the path you once abandoned. (If you’re really really sure that your current changes are forever garbage, then you can clean your workspace with `git restore` (see p. ) instead of `git commit`.)

Okay, now the choices. I’ll give you a couple of the most common ones: `git reset` and `git revert`.

- <u>Option \#1: `git reset`.</u> This tells git: “I want to teleport back in time and continue life from a previous version of myself.” (*Warning*: don’t use this option if you’ve already pushed some of the commits that you’re undoing to your team repo! (see next section.))

  First, use the git log to locate **the version you want to go back to**, as described in the previous section. Make a note of the first few characters of the commit hash. (For example, `2fe3`.) Once you’ve done that, run this command:

  ```
  $ git reset --hard 2fe3
  ```

  substituting your own commit hash (for the version you want to go back to) of course. You have now gone “permanently” back in time, and can continue your work from the previous state. If you do a `git log` right now, none of the future commits will even appear. If you ever change your mind and want to go back to the future after all, you can find the commit hash of the future commit using:

  ```
  $ git log --reflog
  ```

  and then do another “`git reset --hard`” with that future commit hash.

- <u>Option \#2: `git revert`.</u> This tells git: “One of my (or our) previous commits was a mistake. Please undo those changes, but leave me here in the (revised) future.”

  First, use the git log to locate **the offending commit you want to undo**. Make a note of the first few characters of the commit hash. (For example, `b6b7`.) Once you’ve done that, run this command:

  ```
  $ git revert b6b7
  ```

  substituting your own commit hash (for the commit you want to undo) of course. This operation creates a *new* commit to represent “the undoing of the offending commit’s changes,” and hence you’ll be prompted for a commit message. You can accept the default or type a more descriptive one, and then voilà, the effect of the bad commit’s changes will be canceled, and you can carry on.

(I’ve gotten messed up on this before, so heads-up: note that for the `git reset` command (option \#1), you specify the hash of the “good” commit that you want to go back to, whereas for the `git revert` command (option \#2), you specify the hash of the “bad” commit that you want to undo.)

There are other options too, which I encourage you to Google. The important point is to think through exactly what it is you want to do, so you can make sure that the command you choose applies to your situation. I’ve used both of the above options (and others) numerous times, depending on my scenario.

<a id="team-based-version-control-with-git" name="team-based-version-control-with-git"></a>

## 14.6 Team-based version control with `git`

In a team environment, the `git` tool works much the same way, but with an added level of complexity to “join” the developers together. Look at the revised picture in Figure [14.3](#fig-teamGit).

<figure id="fig-teamGit">
  <a id="fig-teamGit" name="fig-teamGit"></a>
  <p><img src="https://github.com/jzeitz/blueprints/raw/main/teamGit.svg" alt="A development team’s repos and workspaces." width="840" /></p>
  <figcaption><strong>Figure 14.3: </strong>A development team’s repos and workspaces.</figcaption>
</figure>
<p>&nbsp;</p>

We now have two developers working on this feline program: Filbert and his colleague Betty Lou. The picture is considerably more complex. First, notice that the three large salmon-colored squares represent *different machines* which communicate only over the Internet. Filbert and Betty Lou each have their own laptop to do development on. And in addition, there is a third machine involved: a publicly-available hosting service like BitBucket, SourceForge, or github. Think of this public repo as the team’s “home base”: despite the fact that at any given moment Filbert and Betty Lou may be writing new code for the project, the latest stable version is always available in the repo.

There are also some new `git` verbs we need to learn about to make this picture work. To wit:

- `git clone`: Normally, the way this whole process kicks off is that someone creates the initial version of the repo on github, and the other team members **clone** copies of it. “Clone” is exactly what it sounds like: it means to make an exact duplicate.

  github makes it easy to do this in a variety of ways. Perhaps the most common is when one developer starts with an embryonic version of the code base, creates his/her own local git repo, and then “pushes” (see below) this to a new github project. It’s also possible to start on github with a brand-new blank project. At the time of this writing, a very helpful and obvious green “New” button is present on the github main account screen, with instructions to follow for each of these different starting techniques.[^49]

  On the github project page, you’ll see a button that says “Clone or download,” and which will display a specific URL to your project if you click on it. Then, on your local machine, you can go to the directory you want to be the parent of your project, and type something like:

  ```
  $ git clone https://github.com/stuff/projectName.git projectName
  ```

  which will populate your filesystem with a copy of all the repo’s files.

- `git push`: As usual, you’ll constantly be making your own local commits to your own copy of the repo as you work. You should do this every time you reach a stopping point.

  A new operation in the team environment is the “`git push`”. It says “take the updated contents of my own local repo (which have already been committed) and propagate them up to the team repo in github.” This is how you share your changes with your teammates.

  Rule of thumb: making a local `commit` should be a common operation. Doing a `push`, on the other hand, is rarer: you only do it when your teammates need your latest code, and when your code is stable enough to warrant making it “the new normal” in the team repo.

  Last thing on `git push`: you normally don’t do a `push` until *after* doing a `pull` to make sure you have your teammate’s latest code integrated in yours. See next bullet.

- `git pull`: The inverse process of `push` is `pull`. It means, “go to github, fetch whatever changes have been made by my fellow developers, and integrate them into my repo so I have the latest and greatest.”

  Now here’s where `git` is fancy, and dare I say, seemingly magic. Suppose you’ve been editing code for the project at the same time your teammates are, and furthermore you’re actually editing *the same files*. Doesn’t that seem like it would be a nightmare? Doesn’t it seem like you would each be making incompatible changes, and that one person’s work is ultimately doomed to be wiped out by the other person’s changes?

  That fear is indeed true if you’re thinking of your code “a file at a time.” But `git` is smart enough to consider your code “a *line* at a time.” So if Filbert and Betty Lou are both making changes to `Hairball.java`, but they’re working on *different parts* of that file, it turns out that git can automatically and intelligently **merge** the changes without you even having to worry about it.

  When you do a `git pull` operation, *read the output carefully.* About 95% of the time, it will give you a happy message like this:

  ```
  Auto-merging Hairball.java
  Merge made by the 'recursive' strategy.
   Hairball.java | 1 +
   1 file changed, 1 insertion(+)
  ```

  This is git’s way of saying, “your teammate was editing the same file(s) as you, but it’s chill; I figured out how to put their changes into your copy without messing up anything you were doing.” When this first happened to me, I admit I was fearful, and couldn’t comprehend how it could really be smart enough to integrate those changes without me checking. But I’ve since learned to stop worrying and love the bomb, and it really is “all good.”

  The other 5% of the time, you’re not so lucky, and you’ll get a sad message that says:

  ```
  Auto-merging Hairball.java
  CONFLICT (content): Merge conflict in Hairball.java
  Automatic merge failed; fix conflicts and then commit the result.
  ```

  This situation is called a **conflict** and essentially means that you and your teammate were working in the same *part* of the file and made incompatible changes. Perhaps one of you changed line 57 in one way, and the other of you changed line 57 in a different way. Or perhaps one of you changed line 90, while the other completely deleted lines 85-95. In these cases, git can’t figure out what you want to do, so it throws it back to you and asks you to manually resolve it.

  Resolving it is generally pretty easy. You open up the offending file(s) in `vim`, and look for the markers “$`<<<<<`$”, “$`=====`$”, and “$`>>>>>`$”. Here’s the kind of thing you’ll see:

  ```
  ...
  <<<<<<< HEAD
   * <tt>Cats</tt> are wonderful creatures that make good 
   * house pets.
  =======
   * A <tt>Cat</tt> is a small fuzzy animal that coerces
   * humans into paying enormous sums of money and weekends
   * of labor in exchange for being "cute."
  >>>>>>> c6812dcd33b977de0e7f0e9cab1eb1376bcfda88
  ...
  ```

  Here’s how to decipher that. The lines between the “$`<<<<<`$ `HEAD`” and the “$`=====`$” are what *you* had in your version of the file. In this example, you changed the `Cat` class JavaDoc entirely by rewriting it in a more feline-friendly way. Meanwhile, your teammate (whose code is marked between the “$`=====`$” and the “$`>>>>>`$ `c6812...`”) made a smaller change to that comment, changing “furry” to “fuzzy.” All that matters now is what you want to do about these changes. It’s your job as a developer to restore that part of the `Cat.java` file to be *what your team wants the code to look like moving forward.* Perhaps you keep your change, perhaps you keep your teammate’s, perhaps it’s a combination of both. But after fixing it up the way it should be (with maybe a phone call or chat session on Slack with your colleague to make sure you’re on the same page), you will have removed the “$`<<<<<`$” and “$`=====`$” and “$`>>>>>`$” markers and can “`git add`” and commit your changes. Finally, you can then push the combined changes to the team repo, and everything goes on hunky dory.

  Normally, the only time you end up in the 5% conflict case (instead of the 95% auto-merge case) is when you and your teammates aren’t communicating well (or enough). Two developers both editing the same lines of code and not realizing that the other person is doing it is usually a sign that you need to work more closely together or be more explicit about who’s working on what. A simple email or text often does the trick.

Bottom line: using the `git` verbs `add`, `commit`, `pull`, and `push` properly is your key to ensuring your team has a living, breathing, healthy, working repository of shared code.

Here are the most common pitfalls I see:

<div class="compactitem">

Forgetting to do a `pull` before trying a `push`. git won’t allow you to `push` into a repo if you’re out-of-date. You must first `pull` the recent changes so you’re all in sync, and *then* you can `push` your new changes to it.

Forgetting to do a local `commit` before trying to `pull`. git won’t let you pull changes from another repo if you have car parts all over your own garage. Make sure you check everything in and have a clean local workspace before doing that.[^50]

</div>

<a id="design1" name="design1"></a>

[^49]: Services like github and BitBucket are free to use, by the way, as long as you keep your repo public and visible to the world. The idea is that they’re trying to promote open source software, so in exchange for sharing your ideas, they’re giving you free storage space and tools. Some services even have free *private* repos – after being purchased by Microsoft, github now offers this feature for teams with three or fewer developers.

[^50]: <a id="gitStash" name="gitStash"></a> An alternative to a full local commit here is the “`git stash`” command which I’ve found useful. Doing a “`stash`” is different than a `commit`, since you’re not actually marking version control with labeled changes. Instead, you’re sort of sweeping stuff under the rug to make your workspace temporarily clean, for the sake of doing an important `pull` operation from your teammates. You can then pull your stuff back out from under your rug and continue. For details, type “`man git stash`” and read carefully.

