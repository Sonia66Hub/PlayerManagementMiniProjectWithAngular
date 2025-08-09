namespace PlayerManagement.Models
{
    public class Manager
    {
        public int ManagerId { get; set; }

        public string Name { get; set; } = null!;

        public DateTime Dob { get; set; }

        public string? ImageUrl { get; set; }

        public string ContactNumber { get; set; } = null!;

        public string Email { get; set; } = null!;

        public bool IsActive { get; set; }
        public ICollection<ManagerTrainerAssignment> ManagerTrainerAssignments { get; set; } = new List<ManagerTrainerAssignment>();

    }
    public class ManagerTrainerAssignment
    {
        public int ManagerTrainerAssignmentId { get; set; }
        public int ManagerId { get; set; }
        public virtual Manager Manager { get; set; }
        public int TrainerId { get; set; }
        public virtual Trainer Trainer { get; set; }
        public DateTime JoiningDate { get; set; }

    }
}
