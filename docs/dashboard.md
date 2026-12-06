---

title: Dashboard
layout: default
nav_order: 2
---

# Dashboard

The dashboard page displays the tournaments associated with your account. From here, you can open or modify an existing tournament, or create a new one. Deleting a tournament is not supported in the UI. Contact someone with database access if a tournament needs to be removed.

## Tournament Attributes

{: .neutral-title }

> Note
>
> Changes to tournament attributes apply only to future logs and do not modify existing ones.

### Tournament Name

Enter a name for the tournament. This field is required, though duplicate names are allowed across tournaments. This name identifies the tournament on the dashboard, where longer names are truncated after two lines.

### Scoring Rules 

All point deltas must be integers in the range [-9999, 9999] and do not need to sum to zero, with blank fields defaulting to 0.

#### 詐糊 (False Win)

Enter point deltas for the loser (the player who declared the false win) and each of the winners (the remaining players).

#### 打出 (Throw) / 自摸 (Self-Draw) / 包自摸 (Special Case)

Add or remove rows using the `+` and `-` buttons at the bottom. Each faan value must be a unique integer across all rows, and at least one row is required.

### Boom Hands

Enter comma-separated names for boom hands. When a player records a hand with the maximum faan value, they are prompted to select one of the options listed here. An "Other" option is included automatically, making it the only choice if the field is left blank. This field is recorded only as an additional data point in the logs for statistical analysis.
