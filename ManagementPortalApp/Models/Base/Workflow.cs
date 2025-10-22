namespace ManagementPortalApp.Models.Base
{
    public class Workflow
    {
        public int? id { get; set; }
        public string? workflowname { get; set; }
        public bool? isactive { get; set; }
        public DateTime? createddatetime { get; set; }
        public string? createdby { get; set; }
        public DateTime? editdatetime { get; set; }
        public string? editdby { get; set; }
    }
}
