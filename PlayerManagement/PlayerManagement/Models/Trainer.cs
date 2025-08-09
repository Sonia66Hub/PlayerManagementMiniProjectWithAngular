using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace PlayerManagement.Models
{
    public class Trainer
    {
        public int TrainerId { get; set; }

        [Required(ErrorMessage = "Required.")]
        [StringLength(100, ErrorMessage = "Cannot exceed 100 characters.")]
        public string TrainerName { get; set; }

        [Column(TypeName = "date")]
        [DisplayFormat(DataFormatString = "{0:yyyy-MM-dd}", ApplyFormatInEditMode = true)]
        public DateTime? DateOfBirth { get; set; }

        [Required(ErrorMessage = "Required.")]
        [StringLength(15, ErrorMessage = "Cannot exceed 15 characters.")]
        public string MobileNo { get; set; }

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid Email Address.")]
        [StringLength(100, ErrorMessage = "Cannot exceed 100 characters.")]
        public string Email { get; set; }

        public string Picture { get; set; } = "noimage.png";

        [NotMapped]
        public IFormFile? PictureFile { get; set; }

        public bool IsExperienced { get; set; }
        public ICollection<ManagerTrainerAssignment> ManagerTrainerAssignments { get; set; } = new List<ManagerTrainerAssignment>();
        public ICollection<TrainerSkill> TrainerSkills { get; set; } = new List<TrainerSkill>();
    }

    public class TrainerSkill
    {
        public int TrainerSkillId { get; set; }
        public int TrainerId { get; set; }
        public virtual Trainer Trainer { get; set; }
        public int SkillId { get; set; }
        public virtual Skill Skill { get; set; }
        [Required]
        [Range(0, 100, ErrorMessage = "Experience must be between 0 and 100 years.")]
        public int Experience { get; set; }
    }

    public class Skill
    {
        public int SkillId { get; set; }

        [Required(ErrorMessage = "Required.")]
        [StringLength(50, ErrorMessage = "Cannot exceed 50 characters.")]
        public string SkillName { get; set; }
        public ICollection<TrainerSkill> TrainerSkills { get; set; } = new List<TrainerSkill>();
    }
}
