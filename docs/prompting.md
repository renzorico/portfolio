# Prompting Guide

## Session setup
Start every session with:
1. The role: `"You are the Builder."`
2. The relevant skill if needed: `"Read skills/ui-builder.md."`
3. The relevant doc if needed: `"Follow docs/design-system.md."`

## Prompt template
```
You are the [Role].
Task: [specific deliverable]
Reference: [doc or skill]
Constraint: [what not to do]
```

## Examples

**Build a component**
```
You are the Builder.
Task: Build the ProjectCard component.
Reference: docs/design-system.md, docs/content-model.md
Constraint: shadcn/ui Card only. No custom CSS beyond Tailwind.
```

**Write project content**
```
You are the Editor.
Task: Write content/projects/ds-radar.md.
Reference: docs/content-model.md, skills/case-study-writer.md
Constraint: No invented metrics. No buzzwords.
```

**Review structure**
```
You are the Architect.
Task: Review app/ against docs/architecture.md.
Output: Numbered issues only. No fixes.
```

## Rules
- One role per session. Switch explicitly when the task changes.
- Reference docs instead of restating their contents ("follow docs/design-system.md" not "use zinc-950 background and...").
- `.claudeignore` keeps `node_modules/`, `.next/`, and lock files out of context automatically.
