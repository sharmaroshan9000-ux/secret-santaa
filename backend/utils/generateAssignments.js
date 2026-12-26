
const generateAssignments = (participants) => {
  if (participants.length < 2) {
    throw new Error("At least 2 participants are required");
  }

  // Copy participants into a separate array
  const receivers = [...participants];

  // Shuffle receivers randomly (Fisher-Yates algorithm)
  for (let i = receivers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [receivers[i], receivers[j]] = [
      receivers[j],
      receivers[i]
    ];
  }

  // Check that nobody is assigned themselves
  const hasSelfAssignment = participants.some(
    (participant, index) =>
      participant._id.toString() === receivers[index]._id.toString()
  );

  // If someone gets themselves, generate again
  if (hasSelfAssignment) {
    return generateAssignments(participants);
  }

  // Create final assignments
  return participants.map((participant, index) => ({
    giver: participant._id,
    receiver: receivers[index]._id
  }));
};

module.exports = generateAssignments;
