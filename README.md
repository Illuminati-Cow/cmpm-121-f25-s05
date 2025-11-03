# Refactoring Code Smells

## Code Smells -> Refactorings

1. Counter variable has undescriptive name "c" **->** rename to `counter`
2. Header and id constant literals have undescriptive names and are only used in one location each, soon after their declaration **->** remove project name temp var and rename vars
3. Button id constants are inconsistently named and some use literals **->** Change all to use consistent naming convention and extract literals into constants
4. DOM vars have undescriptive names **->** Rename the DOM variables
5. Setup function has many superflous comments **->** Remove comments in favor of obvious code
6. Setup function is too long **->** Fixed by implementing the following refactorings and by extracting the setting of the innerHTML to a method
7. null checks on DOM vars should be explicit **->** Instead of using implicit null to false comparison, explicity compare to null so that the code is self-documenting
8. Duplicated logic differing only by one unique statement in all three event listeners **->** Extract method to deduplicate code and make it clearer that the buttons all do the same thing except for differing in how they affect the counter variable
9. start function seems to be speculatively created, serving no purpose **->** Remove function and call `setup` directly
